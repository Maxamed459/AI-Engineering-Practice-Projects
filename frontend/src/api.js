// All talk with the Django backend is in this one file.
// This file has NO visible text. Errors carry a code, and the UI translates it.

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const MAX_HISTORY = 20;

export class ChatError extends Error {
  constructor(code) {
    super(code);
    this.code = code; // NETWORK | RATE_LIMIT | MODEL_FAIL | BAD_INPUT | SERVER
  }
}

// The plan is stored in `itinerary`, not in `content`. So for assistant
// messages we send both together, in the same JSON shape the model uses.
// Without this, the model forgets its own plan.
function toApiMessage(message) {
  if (message.role === "assistant") {
    return {
      role: "assistant",
      content: JSON.stringify({
        reply: message.content,
        itinerary: message.itinerary ?? null,
      }),
    };
  }
  return { role: "user", content: message.content };
}

// language: "so" or "en". The backend uses it to choose the answer language.
// Returns { reply: string, itinerary: object | null }
export async function sendChat(messages, language) {
  const payload = {
    messages: messages.slice(-MAX_HISTORY).map(toApiMessage),
    language,
  };

  let response;
  try {
    response = await fetch(`${API_URL}/api/chat/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // fetch throws when the server is off or the network is down
    throw new ChatError("NETWORK");
  }

  if (!response.ok) {
    if (response.status === 429) throw new ChatError("RATE_LIMIT");
    if (response.status === 502) throw new ChatError("MODEL_FAIL");
    if (response.status === 400) throw new ChatError("BAD_INPUT");
    throw new ChatError("SERVER");
  }

  const data = await response.json();
  return { reply: data.reply ?? "", itinerary: data.itinerary ?? null };
}
