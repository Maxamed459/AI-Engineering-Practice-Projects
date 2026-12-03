import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import Itinerary from "./Itinerary.jsx";
import { Waypoints } from "lucide-react";

// Wide Markdown tables get their own scroll area, so the page never scrolls sideways.
const markdownComponents = {
  table: ({ node, ...props }) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
};

// Make plain text from the reply and the itinerary, for the Copy button.
function buildCopyText(content, itinerary, t) {
  const parts = [content];
  if (itinerary?.days?.length) {
    parts.push(itinerary.title);
    itinerary.days.forEach((d) => {
      const cost = typeof d.cost_usd === "number" ? ` ($${d.cost_usd})` : "";
      parts.push(
        `${t("itinerary.day")} ${d.day} - ${d.place}: ${(d.activities ?? []).join(", ")}${cost}`,
      );
    });
  }
  return parts.filter(Boolean).join("\n\n");
}

function CopyButton({ text }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard can be blocked; nothing else to do
    }
  }

  return (
    <button type="button" className="copy-btn" onClick={handleCopy}>
      {copied ? `✓ ${t("copied")}` : t("copy")}
      <span className="sr-only" aria-live="polite">
        {copied ? t("copied") : ""}
      </span>
    </button>
  );
}

export default function Message({ role, content, itinerary }) {
  const { t } = useLanguage();

  if (role === "user") {
    return (
      <div className="row user">
        <div className="bubble user">
          <p>{content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="row assistant">
      <Waypoints className="avatar" role="img" aria-label={t("assistant")} />
      <div className="bubble assistant">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={markdownComponents}
        >
          {content}
        </ReactMarkdown>
        {itinerary && <Itinerary data={itinerary} />}
        <div className="bubble-actions">
          <CopyButton text={buildCopyText(content, itinerary, t)} />
        </div>
      </div>
    </div>
  );
}
