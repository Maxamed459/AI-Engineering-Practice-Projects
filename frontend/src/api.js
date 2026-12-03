const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const MAX_HISTORY = 20;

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

// Returns { reply: string, itinerary: object | null }
export async function sendChat(messages) {
  const payload = { messages: messages.slice(-MAX_HISTORY).map(toApiMessage) };

  let response;
  try {
    response = await fetch(`${API_URL}/api/chat/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Ma helin server-ka. Hubi in Django uu shaqeynayo (port 8000).");
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Codsiyo badan ayaad dirtay. Fadlan sug hal daqiiqo.");
    }
    if (response.status === 502) {
      throw new Error("Moodelka ma jawaabin. Fadlan mar kale isku day.");
    }
    if (response.status === 400) {
      throw new Error("Fariinta ma saxna ama way dheer tahay (max 4000).");
    }
    throw new Error(`Cilad server (${response.status}). Fadlan mar kale isku day.`);
  }

  const data = await response.json();
  return { reply: data.reply ?? "", itinerary: data.itinerary ?? null };
}