export function Bars({ title, rows, money, note }) {
  const fmt = (v) => (money ? '$' : '') + v.toLocaleString('en-US');
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <figure className="chart">
      <figcaption>{title}</figcaption>
      {rows.map(([label, v]) => (
        <div className="bar-row" key={label} title={`${label}: ${fmt(v)}`}>
          <span>{label}</span>
          <div className="track">{v > 0 && <i style={{ width: `${(v / max) * 100}%` }} />}</div>
          <b>{fmt(v)}</b>
        </div>
      ))}
      {note && <p className="note">{note}</p>}
    </figure>
  );
}

export function Line({ title, values, money }) {
  const fmt = (v) => (money ? '$' : '') + v.toLocaleString('en-US');
  const max = Math.max(1, ...values);
  const pts = values.map((v, i) => [12 + (i * 276) / (values.length - 1), 110 - (v / max) * 86]);
  const last = pts[pts.length - 1];
  return (
    <figure className="chart">
      <figcaption>{title}</figcaption>
      <svg viewBox="0 0 300 132" role="img" aria-label={`${title}: ${values.map(fmt).join(', ')}`}>
        <line x1="12" y1="110" x2="288" y2="110" stroke="var(--line)" />
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#0F3B33" strokeWidth="2" strokeLinejoin="round" />
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4" fill="#0F3B33" stroke="#FAF6EE" strokeWidth="2" />
            <circle cx={x} cy={y} r="12" fill="transparent"><title>{`Month ${i + 1}: ${fmt(values[i])}`}</title></circle>
          </g>
        ))}
        <text x={last[0]} y={last[1] - 10} textAnchor="end" fontSize="12" fill="#10231F">{fmt(values[values.length - 1])}</text>
        <text x="12" y="126" fontSize="10" fill="#10231F">Month 1</text>
        <text x="288" y="126" fontSize="10" textAnchor="end" fill="#10231F">{`Month ${values.length}`}</text>
      </svg>
    </figure>
  );
}
