/* The inline figure renderer, shared by the midterm papers (Exam) and the
   final Section 1 papers (Final). Figures are plain data: pre-projected
   series, dots and paths in the viewBox coordinate system. */
export default function Figure({ name, figures }) {
  const f = figures[name];
  if (!f) return null;
  return (
    <figure className="my-4 border rounded-lg bg-card p-3">
      {/* the 2025 paper prints the Python that produced the plot above it */}
      {f.code && (
        <pre className="font-mono text-[11px] leading-snug text-code-fg bg-code-bg rounded-lg p-3 mb-3 overflow-x-auto whitespace-pre">{f.code}</pre>
      )}
      <svg viewBox={f.viewBox} className="w-full max-w-[420px] mx-auto block" role="img" aria-label={f.caption}>
        {/* axes */}
        <line x1="40" y1="215" x2="395" y2="215" stroke="var(--border)" strokeWidth="1.5" />
        <line x1="40" y1="12" x2="40" y2="215" stroke="var(--border)" strokeWidth="1.5" />

        {f.line && (
          <line {...f.line} stroke="var(--destructive)" strokeWidth="1.5" />
        )}

        {f.paths?.map((p, i) => (
          <path key={i} d={p.d} fill="none" stroke={p.stroke} strokeWidth="2"
                strokeDasharray={p.dash || undefined} strokeLinecap="round" />
        ))}

        {/* a plotted series, given as pre-projected "x,y x,y …" */}
        {f.series?.map((s, i) => (
          <polyline key={i} points={s.points} fill="none" stroke={s.stroke}
                    strokeWidth={s.width || 1.3} strokeDasharray={s.dash || undefined}
                    strokeLinejoin="round" />
        ))}

        {/* scatter, e.g. the points of a normal probability plot */}
        {f.dots?.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.3" fill="var(--blue-bright)" />
        ))}

        {f.acf && (
          <>
            <line x1="40" y1="120" x2="395" y2="120" stroke="var(--muted-foreground)" strokeWidth="1" />
            <rect x="40" y="108" width="355" height="24" fill="var(--blue-bright)" opacity="0.12" />
            {f.acf.map((v, i) => {
              /* keep the original 22px spacing for short ACFs, and squeeze
                 longer ones so the last lag still lands inside the axes */
              const x = 52 + i * Math.min(22, 340 / Math.max(1, f.acf.length - 1));
              const y = 120 - v * 100;
              return (
                <g key={i}>
                  <line x1={x} y1="120" x2={x} y2={y} stroke="var(--blue-bright)" strokeWidth="2" />
                  <circle cx={x} cy={y} r="3" fill="var(--blue-bright)" />
                </g>
              );
            })}
          </>
        )}

        {/* point labels, in viewBox coordinates, for naming things like F/T/MV */}
        {f.labels?.map((l, i) => (
          <text key={`lb${i}`} x={l.x} y={l.y} fontSize={l.size || 11} fontWeight="600"
                fill={l.fill || "var(--foreground)"} textAnchor={l.anchor || "start"}
                fontFamily="Inter, system-ui, sans-serif">{l.text}</text>
        ))}

        {f.legend?.map((l, i) => (
          <g key={i}>
            <line x1="266" y1={26 + i * 15} x2="292" y2={26 + i * 15} stroke={l.stroke}
                  strokeWidth="2" strokeDasharray={l.dash || undefined} />
            <text x="298" y={29 + i * 15} fontSize="10" fill="var(--muted-foreground)"
                  fontFamily="var(--font-mono)">{l.label}</text>
          </g>
        ))}

        <text x="217" y="236" textAnchor="middle" fontSize="11" fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)">{f.xlabel}</text>
        <text x="14" y="115" textAnchor="middle" fontSize="11" fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)" transform="rotate(-90 14 115)">{f.ylabel}</text>
      </svg>
      <figcaption className="text-[12px] text-muted-foreground text-center mt-2">{f.caption}</figcaption>
    </figure>
  );
}
