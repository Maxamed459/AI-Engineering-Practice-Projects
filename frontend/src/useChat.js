import { useEffect, useState } from "react";
import { sendChat } from "./api.js";

const STORAGE_KEY = "somali-travel-chat:messages";

function loadMessages() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// language: "so" or "en". It is sent to the backend with every request.
// `error` is a CODE (for example "NETWORK"). The UI translates it.
export function useChat(language) {
  const [messages, setMessages] = useState(loadMessages);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // storage can be full or blocked; the chat still works without it
    }
  }, [messages]);

  // Ask the backend, then add the assistant message to the list.
  async function getAnswer(history) {
    setError("");
    setLoading(true);
    try {
      const { reply, itinerary } = await sendChat(history, language);
      setMessages([
        ...history,
        { id: crypto.randomUUID(), role: "assistant", content: reply, itinerary },
      ]);
    } catch (err) {
      setError(err.code || "SERVER");
    } finally {
      setLoading(false);
    }
  }

  async function send(text) {
    const content = text.trim();
    if (!content || loading) return;

    const userMessage = { id: crypto.randomUUID(), role: "user", content };
    const history = [...messages, userMessage];

    setMessages(history); // show the user message right away
    await getAnswer(history);
  }

  async function retry() {
    if (loading || messages.length === 0) return;
    if (messages[messages.length - 1].role !== "user") return;
    await getAnswer(messages);
  }

  function clearChat() {
    setMessages([]);
    setError("");
  }

  return { messages, loading, error, send, retry, clearChat };
}
