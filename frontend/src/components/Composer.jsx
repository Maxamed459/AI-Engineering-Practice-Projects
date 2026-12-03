import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { Send } from "lucide-react";

export default function Composer({ onSend, disabled }) {
  const { t } = useLanguage();
  const [input, setInput] = useState("");

  function submit() {
    if (!input.trim() || disabled) return;
    onSend(input);
    setInput("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    submit();
  }

  // Enter sends. Shift+Enter makes a new line.
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <label htmlFor="chat-input" className="sr-only">
        {t("inputLabel")}
      </label>
      <textarea
        id="chat-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={t("placeholder")}
        rows={2}
        maxLength={4000}
      />
      <button
        type="submit"
        className="send-button"
        aria-label={t("send")}
        title={t("send")}
        disabled={disabled || !input.trim()}
      >
        <Send color="currentColor" />
      </button>
    </form>
  );
}
