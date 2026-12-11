/* Renderer for the figures that appear on the Section 2 notes pages.
   A figure is plain data: a viewBox plus a list of primitives already
   projected into that viewBox. Colours are named so both themes work. */

const C = {
  ink: "var(--foreground)",
  mut: "var(--muted-foreground)",
  bd: "var(--border)",
  blue: "var(--blue-bright)",
  red: "var(--destructive)",
  grn: "var(--emerald)",
  amb: "var(--amber)",
};
const col = (c) => C[c] || c || C.ink;

export default function NotesFigure({ fig }) {
  if (!fig) return null;
  return (
    <svg
      viewBox={fig.vb}
      className="w-full block mx-auto"
      style={{ maxWidth: fig.max ? `${fig.max}px` : undefined }}
      role="img"
      aria-label={fig.alt || "figure"}
    >
      {fig.el.map((e, i) => {
        if (e.t === "line")
          return (
            <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
                  stroke={col(e.c)} strokeWidth={e.sw || 1}
                  strokeDasharray={e.dash || undefined} strokeLinecap="round" />
          );
        if (e.t === "poly")
          return (
            <polyline key={i} points={e.pts} fill={e.fill ? col(e.fill) : "none"}
                      fillOpacity={e.op ?? 1}
                      stroke={e.c ? col(e.c) : "none"} strokeWidth={e.sw || 1.6}
                      strokeDasharray={e.dash || undefined}
                      strokeLinejoin="round" strokeLinecap="round" />
          );
        if (e.t === "path")
          return (
            <path key={i} d={e.d} fill={e.fill ? col(e.fill) : "none"}
                  fillOpacity={e.op ?? 1}
                  stroke={e.c ? col(e.c) : "none"} strokeWidth={e.sw || 1.6}
                  strokeDasharray={e.dash || undefined}
                  strokeLinejoin="round" strokeLinecap="round" />
          );
        if (e.t === "rect")
          return (
            <rect key={i} x={e.x} y={e.y} width={e.w} height={e.h}
                  fill={e.fill ? col(e.fill) : "none"} fillOpacity={e.op ?? 1}
                  stroke={e.c ? col(e.c) : "none"} strokeWidth={e.sw || 1} rx={e.r || 0} />
          );
        if (e.t === "dot")
          return <circle key={i} cx={e.x} cy={e.y} r={e.r || 2.4} fill={col(e.fill || "blue")} />;
        if (e.t === "text")
          return (
            <text key={i} x={e.x} y={e.y} fontSize={e.size || 11}
                  fontWeight={e.fw || 400} fill={col(e.c || "mut")}
                  textAnchor={e.anchor || "start"}
                  transform={e.rot ? `rotate(${e.rot} ${e.x} ${e.y})` : undefined}
                  style={{ fontFamily: "inherit" }}>
              {e.s}
            </text>
          );
        return null;
      })}
    </svg>
  );
}
