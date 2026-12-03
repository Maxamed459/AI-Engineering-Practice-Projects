import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useChat } from "./useChat.js";
import Itinerary from "./Itinerary.jsx";

const SUGGESTIONS = [
  "Fadlan iga qor safar 3 maalmood ah oo Jazeera ah",
  "Meesaha ugu quruxda badan Soomaaliya?",
  "Safar qoys oo Berbera ah, miyaa ila talin kartaa?",
  "Waa maxay waqtiga ugu fiican ee loo safro Laas Geel?",
];

function Message({ role, content, itinerary }) {
  return (
    <div className={`row ${role}`}>
      <div className={`bubble ${role}`}>
        {role === "assistant" ? (
          <>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            {itinerary && <Itinerary data={itinerary} />}
          </>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const { messages, loading, error, send, retry, clearChat } = useChat();
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  // Scroll down when a new message arrives.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, error]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    send(input);
    setInput("");
  }

  // Enter sends. Shift+Enter makes a new line.
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  const isEmpty = messages.length === 0;
  const lastIsUser =
    messages.length > 0 && messages[messages.length - 1].role === "user";

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Somali Tour Guide</h1>
          <p>Kaaliyaha safarka iyo nasashada Soomaaliya</p>
        </div>
        {!isEmpty && (
          <button className="ghost" onClick={clearChat} disabled={loading}>
            Wada-hadal cusub
          </button>
        )}
      </header>

      <main className="chat">
        {isEmpty && (
          <div className="welcome">
            <h2>Soo dhawoow! 👋</h2>
            <p>
              Waxaan kaa caawin karaa qorshaynta safarkaaga iyo meelaha
              nasashada ee Soomaaliya. Dooro su'aal ama qor mid cusub.
            </p>
            <div className="suggestions">
              {SUGGESTIONS.map((text) => (
                <button key={text} onClick={() => send(text)}>
                  {text}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <Message key={m.id} role={m.role} content={m.content} />
        ))}

        {loading && (
          <div className="row assistant">
            <div
              className="bubble assistant typing"
              aria-label="Waa la qorayaa"
            >
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {error && (
          <div className="error" role="alert">
            <span>{error}</span>
            {lastIsUser && (
              <button onClick={retry} disabled={loading}>
                Mar kale isku day
              </button>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </main>

      <form className="composer" onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Qor su'aashaada halkan..."
          rows={1}
          maxLength={4000}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Dir
        </button>
      </form>
    </div>
  );
}
