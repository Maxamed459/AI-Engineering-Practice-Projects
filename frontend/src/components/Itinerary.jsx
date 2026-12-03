import { useLanguage } from "../i18n/LanguageContext.jsx";

// Shows a trip plan from the backend.
// Desktop: a table. Mobile (below 600px): one card for each day.
// Data shape: { title, days: [{ day, place, activities: [], cost_usd }] }

const hasCost = (d) => typeof d.cost_usd === "number";

export default function Itinerary({ data }) {
  const { t } = useLanguage();

  if (!data || !Array.isArray(data.days) || data.days.length === 0) {
    return null;
  }

  const total = data.days.reduce((sum, d) => sum + (hasCost(d) ? d.cost_usd : 0), 0);
  const showTotal = data.days.some(hasCost);

  return (
    <section className="itinerary">
      <h3>{data.title}</h3>

      {/* Table: hidden on small screens */}
      <div className="it-table">
        <table>
          <thead>
            <tr>
              <th scope="col">{t("itinerary.day")}</th>
              <th scope="col">{t("itinerary.place")}</th>
              <th scope="col">{t("itinerary.activities")}</th>
              <th scope="col">{t("itinerary.cost")}</th>
            </tr>
          </thead>
          <tbody>
            {data.days.map((d) => (
              <tr key={d.day}>
                <td>{d.day}</td>
                <td>{d.place}</td>
                <td>{(d.activities ?? []).join(", ")}</td>
                <td>{hasCost(d) ? d.cost_usd : "-"}</td>
              </tr>
            ))}
          </tbody>
          {showTotal && (
            <tfoot>
              <tr>
                <td colSpan={3}>{t("itinerary.total")}</td>
                <td>{total}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Cards: shown only on small screens */}
      <ol className="it-cards">
        {data.days.map((d) => (
          <li key={d.day} className="it-card">
            <div className="it-card-head">
              <span className="it-day">
                {t("itinerary.day")} {d.day}
              </span>
              <strong>{d.place}</strong>
            </div>
            <ul>
              {(d.activities ?? []).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
            {hasCost(d) && (
              <p className="it-cost">
                {t("itinerary.cost")}: {d.cost_usd}
              </p>
            )}
          </li>
        ))}
        {showTotal && (
          <li className="it-total">
            {t("itinerary.total")}: <strong>{total}</strong>
          </li>
        )}
      </ol>
    </section>
  );
}
