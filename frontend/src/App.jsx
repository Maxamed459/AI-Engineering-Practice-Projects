import { useEffect, useRef } from "react";
import { useChat } from "./useChat.js";
import { useLanguage } from "./i18n/LanguageContext.jsx";
import Header from "./components/Header.jsx";
import Message from "./components/Message.jsx";
import Composer from "./components/Composer.jsx";
import { Waypoints } from "lucide-react";

export default function App() {
  const { language, t } = useLanguage();
  const { messages, loading, error, send, retry, clearChat } =
    useChat(language);
  const bottomRef = useRef(null);

  // Scroll down when a new message arrives.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, error]);

  const isEmpty = messages.length === 0;
  const lastIsUser =
    messages.length > 0 && messages[messages.length - 1].role === "user";
  const suggestions = t("suggestions"); // an array, in the current language

  return (
    <div className="app">
      <Header showNewChat={!isEmpty} onNewChat={clearChat} disabled={loading} />

      <main
        className="chat"
        role="log"
        aria-live="polite"
        aria-label={t("chatLabel")}
      >
        {isEmpty && (
          <div className="welcome">
            <p className="hero-title" aria-hidden="true">
              {t("appName")}
            </p>
            <div className="suggestions">
              {Array.isArray(suggestions) &&
                suggestions.map((text) => (
                  <button key={text} type="button" onClick={() => send(text)}>
                    {text}
                  </button>
                ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <Message
            key={m.id}
            role={m.role}
            content={m.content}
            itinerary={m.itinerary}
          />
        ))}

        {loading && (
          <div className="row assistant">
            <Waypoints className="avatar" aria-hidden="true" />
            <div
              className="bubble assistant typing"
              role="status"
              aria-label={t("typing")}
            >
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {error && (
          <div className="error" role="alert">
            <span>{t(`errors.${error}`)}</span>
            {lastIsUser && (
              <button type="button" onClick={retry} disabled={loading}>
                {t("retry")}
              </button>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </main>

      <Composer onSend={send} disabled={loading} />
    </div>
  );
}
