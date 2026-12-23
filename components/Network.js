// Federated learning diagram. Decoration only: the three steps beside it say the same thing.
// Blue dots are a hospital's data and never leave its box.
// With no data-step on the section (no JS, reduced motion) both routes show, side by side.
const hospitals = [91, 270, 449];
const routes = hospitals.map((x) => {
  const s = Math.sign(270 - x);
  return {
    x,
    side: s,
    d: s === 0
      ? 'M270 99V174'
      : `M${x} 99v25q0 12 ${12 * s} 12H${270 - 33 * s}q${14 * s} 0 ${14 * s} 14v24`,
  };
});

export default function Network() {
  return (
    <svg className="network" viewBox="0 0 540 250" aria-hidden="true">
      <defs>
        <pattern id="diagram-grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="var(--line)" /></pattern>
        <marker id="arrow-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="m0 0 10 5-10 5Z" fill="var(--up)" /></marker>
        <marker id="arrow-down" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="m0 0 10 5-10 5Z" fill="var(--down)" /></marker>
      </defs>
      <rect width="540" height="250" fill="url(#diagram-grid)" />
      <g fill="none">
        {routes.map(({ x, d }) => <path key={x} className="route-base" d={d} />)}
      </g>
      {hospitals.map((x) => (
        <g key={x} className="hospital" transform={`translate(${x - 39} 24)`}>
          <rect width="78" height="72" rx="4" />
          <path d="M23 55V24h10V16h12v8h10v31H23Zm11 0V45h10v10M34 33h10m-5-5v10" />
          <circle className="record" cx="66" cy="13" r="4" />
          <circle className="record" cx="66" cy="36" r="4" />
          <circle className="record" cx="66" cy="59" r="4" />
        </g>
      ))}
      <g className="server" transform="translate(226 177)">
        <rect width="88" height="57" rx="4" />
        <path d="M25 13h38v13H25zM25 32h38v13H25zM31 19.5h4m-4 19h4m6-19h4m-4 19h4" />
      </g>
      <g fill="none" strokeWidth="3">
        {routes.map(({ x, d, side }) => (
          <g key={x} style={{ '--side': side || 1 }}>
            <path className="route up" d={d} pathLength="1" markerEnd="url(#arrow-up)" />
            <path className="route down" d={d} pathLength="1" markerStart="url(#arrow-down)" />
          </g>
        ))}
      </g>
    </svg>
  );
}
