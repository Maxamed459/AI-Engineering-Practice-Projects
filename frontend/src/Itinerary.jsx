export default function Itinerary({ data }) {
  if (!data || !Array.isArray(data.days) || data.days.length === 0) {
    return null;
  }

  const total = data.days.reduce(
    (sum, d) => sum + (typeof d.cost_usd === "number" ? d.cost_usd : 0),
    0,
  );
  const hasCosts = data.days.some((d) => typeof d.cost_usd === "number");

  return (
    <div className="itinerary">
      <h3>{data.title}</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Maalin</th>
              <th>Goobta</th>
              <th>Waxqabad</th>
              <th>Qiyaas ($)</th>
            </tr>
          </thead>
          <tbody>
            {data.days.map((d) => (
              <tr key={d.day}>
                <td>{d.day}</td>
                <td>{d.place}</td>
                <td>{(d.activities ?? []).join(", ")}</td>
                <td>{typeof d.cost_usd === "number" ? d.cost_usd : "-"}</td>
              </tr>
            ))}
          </tbody>
          {hasCosts && (
            <tfoot>
              <tr>
                <td colSpan={3}>Wadarta qiyaasta ah</td>
                <td>{total}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}
