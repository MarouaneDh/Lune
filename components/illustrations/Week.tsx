type Props = { week: number; className?: string };

// Stage selector based on week
function stageOf(week: number): 0 | 1 | 2 | 3 | 4 | 5 {
  if (week <= 3) return 0;
  if (week <= 7) return 1;
  if (week <= 12) return 2;
  if (week <= 22) return 3;
  if (week <= 32) return 4;
  return 5;
}

// Scale factor: grows with week
function scaleOf(week: number): number {
  // 0.15 at week 1 → 1.0 at week 40
  return 0.15 + (Math.min(week, 40) / 40) * 0.85;
}

export function WeekIllustration({ week, className = "" }: Props) {
  const stage = stageOf(week);
  const k = scaleOf(week);
  const w = String(week).padStart(2, "0");

  return (
    <svg viewBox="0 0 400 500" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id={`wk-sac-${week}`} cx="0.5" cy="0.5">
          <stop offset="0%" stopColor="#FAF7F2" />
          <stop offset="70%" stopColor="#F2E5D2" />
          <stop offset="100%" stopColor="#E8D6BA" />
        </radialGradient>
        <linearGradient id={`wk-bg-${week}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7EFE2" />
          <stop offset="100%" stopColor="#E8D6BA" />
        </linearGradient>
      </defs>

      <rect width="400" height="500" fill={`url(#wk-bg-${week})`} />

      {/* Outer concentric rings — distance markers */}
      <g stroke="#8E4F38" strokeOpacity="0.18" fill="none" strokeWidth="0.6" strokeDasharray="2 4">
        <circle cx="200" cy="220" r="150" />
        <circle cx="200" cy="220" r="120" />
        <circle cx="200" cy="220" r="90" />
      </g>

      {/* The "sac" — a soft enclosing oval */}
      <ellipse
        cx="200"
        cy="220"
        rx={70 + 70 * k}
        ry={60 + 70 * k}
        fill={`url(#wk-sac-${week})`}
        stroke="#2A241D"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />

      {/* Stage-dependent embryo / fetus */}
      <g transform={`translate(200 220)`}>
        <StageDrawing stage={stage} k={k} />
      </g>

      {/* Marginalia: week badge + trimester */}
      <g>
        <line x1="40" y1="430" x2="360" y2="430" stroke="#2A241D" strokeOpacity="0.18" strokeWidth="0.8" />
        <text
          x="40"
          y="464"
          fill="#2A241D"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          letterSpacing="2.5"
        >
          WK · {w}
        </text>
        <text
          x="360"
          y="464"
          textAnchor="end"
          fill="#2A241D"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          letterSpacing="2.5"
        >
          {week <= 13 ? "TRIMESTRE I" : week <= 27 ? "TRIMESTRE II" : "TRIMESTRE III"}
        </text>
        <text x="200" y="482" textAnchor="middle" fill="#8E4F38" opacity="0.6" fontFamily="ui-monospace, monospace" fontSize="8" letterSpacing="2.5">
          DE {String(week).padStart(2, "0")} / 40
        </text>
      </g>

      {/* Small floating dots — flora */}
      <g fill="#8E4F38" opacity="0.4">
        <circle cx="58" cy="80" r="1.4" />
        <circle cx="86" cy="64" r="1" />
        <circle cx="332" cy="92" r="1.2" />
        <circle cx="356" cy="72" r="0.9" />
        <circle cx="48" cy="378" r="1.1" />
        <circle cx="362" cy="372" r="0.8" />
      </g>
    </svg>
  );
}

function StageDrawing({ stage, k }: { stage: 0 | 1 | 2 | 3 | 4 | 5; k: number }) {
  const scale = 0.45 + k * 1.1;

  if (stage === 0) {
    // Single blastocyst — small cluster of cells
    return (
      <g transform={`scale(${scale})`}>
        <circle r={14} fill="#C97B5E" fillOpacity="0.85" stroke="#2A241D" strokeWidth="1.1" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={Math.cos(a) * 14} cy={Math.sin(a) * 14} r="3" fill="#8E4F38" />;
        })}
      </g>
    );
  }

  if (stage === 1) {
    // Comma-shaped embryo with tail
    return (
      <g transform={`scale(${scale})`}>
        <path
          d="M -8 -18 Q 14 -22 24 -4 Q 28 14 14 22 Q 0 24 -6 18 Q -12 12 -8 -2 Q -12 -6 -16 -2 Q -22 8 -28 12"
          fill="#C97B5E"
          fillOpacity="0.8"
          stroke="#2A241D"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Eye spot */}
        <circle cx="12" cy="-6" r="2" fill="#2A241D" />
      </g>
    );
  }

  if (stage === 2) {
    // Early embryo with limb buds, large head
    return (
      <g transform={`scale(${scale})`}>
        {/* Head */}
        <ellipse cx="0" cy="-22" rx="22" ry="20" fill="#C97B5E" fillOpacity="0.85" stroke="#2A241D" strokeWidth="1.4" />
        {/* Body curl */}
        <path
          d="M -14 -8 Q -22 14 -6 28 Q 16 32 22 16 Q 22 0 14 -10"
          fill="#C97B5E"
          fillOpacity="0.75"
          stroke="#2A241D"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Limb buds */}
        <circle cx="-18" cy="-2" r="4" fill="#C97B5E" fillOpacity="0.85" stroke="#2A241D" strokeWidth="1" />
        <circle cx="20" cy="-2" r="4" fill="#C97B5E" fillOpacity="0.85" stroke="#2A241D" strokeWidth="1" />
        <circle cx="-8" cy="28" r="4" fill="#C97B5E" fillOpacity="0.85" stroke="#2A241D" strokeWidth="1" />
        <circle cx="14" cy="28" r="4" fill="#C97B5E" fillOpacity="0.85" stroke="#2A241D" strokeWidth="1" />
        {/* Eye dark spot */}
        <circle cx="-6" cy="-24" r="3" fill="#2A241D" />
      </g>
    );
  }

  if (stage === 3) {
    // Recognizable curled fetus, knees up to chest
    return (
      <g transform={`scale(${scale})`}>
        {/* Body curl */}
        <path
          d="
            M -28 -8
            Q -38 14 -22 30
            Q 0 42 22 32
            Q 38 22 36 4
            Q 32 -10 22 -18
            Q 8 -22 -4 -18
            Z
          "
          fill="#C97B5E"
          fillOpacity="0.8"
          stroke="#2A241D"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Head */}
        <ellipse cx="-20" cy="-22" rx="20" ry="18" fill="#E6A48A" stroke="#2A241D" strokeWidth="1.4" />
        {/* Face profile cues */}
        <path d="M -36 -22 Q -38 -16 -36 -10" stroke="#2A241D" strokeWidth="0.8" fill="none" />
        <circle cx="-30" cy="-22" r="1.5" fill="#2A241D" />
        {/* Tucked legs */}
        <path d="M 16 24 Q 24 36 16 44" stroke="#2A241D" strokeWidth="1.3" fill="none" />
        <path d="M -2 30 Q 6 40 -2 48" stroke="#2A241D" strokeWidth="1.3" fill="none" />
        {/* Arm tucked */}
        <path d="M -12 6 Q 0 -4 12 0" stroke="#2A241D" strokeWidth="1.1" fill="none" opacity="0.75" />
        {/* Umbilical cord */}
        <path
          d="M 22 14 Q 38 30 50 50 Q 56 70 48 88"
          stroke="#8E4F38"
          strokeWidth="1.2"
          fill="none"
          opacity="0.7"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (stage === 4) {
    // Well-formed baby curled
    return (
      <g transform={`scale(${scale})`}>
        {/* Body */}
        <path
          d="
            M -34 -10
            Q -44 14 -28 34
            Q -6 48 20 42
            Q 40 32 42 12
            Q 42 -8 30 -20
            Q 12 -26 -4 -22
            Z
          "
          fill="#C97B5E"
          fillOpacity="0.78"
          stroke="#2A241D"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Head — clearly proportioned */}
        <ellipse cx="-26" cy="-26" rx="22" ry="20" fill="#E6A48A" stroke="#2A241D" strokeWidth="1.5" />
        {/* Face features */}
        <path d="M -44 -26 Q -46 -20 -44 -14" stroke="#2A241D" strokeWidth="0.9" fill="none" />
        <circle cx="-36" cy="-28" r="1.6" fill="#2A241D" />
        <path d="M -42 -16 Q -38 -14 -34 -16" stroke="#2A241D" strokeWidth="0.8" fill="none" />
        {/* Ear */}
        <path d="M -18 -28 Q -14 -30 -12 -26" stroke="#2A241D" strokeWidth="0.8" fill="none" opacity="0.7" />
        {/* Tucked legs */}
        <path d="M 22 30 Q 32 44 28 56" stroke="#2A241D" strokeWidth="1.4" fill="none" />
        <path d="M 0 40 Q 14 50 6 60" stroke="#2A241D" strokeWidth="1.4" fill="none" />
        {/* Hand */}
        <circle cx="2" cy="-18" r="3.5" fill="#E6A48A" stroke="#2A241D" strokeWidth="1.1" />
        {/* Umbilical */}
        <path d="M 24 18 Q 44 34 56 56 Q 62 76 54 96" stroke="#8E4F38" strokeWidth="1.3" fill="none" opacity="0.7" strokeLinecap="round" />
        {/* Hair fluff */}
        <path d="M -38 -42 Q -34 -46 -28 -44 Q -22 -46 -16 -42" stroke="#2A241D" strokeWidth="0.9" fill="none" opacity="0.7" />
      </g>
    );
  }

  // stage 5 — full-term, head down
  return (
    <g transform={`scale(${scale}) rotate(180)`}>
      {/* Body */}
      <path
        d="
          M -38 -12
          Q -50 18 -32 38
          Q -6 56 24 48
          Q 48 36 50 14
          Q 50 -10 36 -22
          Q 14 -30 -8 -24
          Z
        "
        fill="#C97B5E"
        fillOpacity="0.78"
        stroke="#2A241D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Head */}
      <ellipse cx="-32" cy="-26" rx="26" ry="22" fill="#E6A48A" stroke="#2A241D" strokeWidth="1.5" />
      <path d="M -54 -26 Q -56 -18 -54 -10" stroke="#2A241D" strokeWidth="0.9" fill="none" />
      <circle cx="-44" cy="-28" r="1.8" fill="#2A241D" />
      <path d="M -50 -14 Q -44 -12 -38 -14" stroke="#2A241D" strokeWidth="0.8" fill="none" />
      {/* Tucked limbs */}
      <path d="M 24 36 Q 36 50 28 64" stroke="#2A241D" strokeWidth="1.4" fill="none" />
      <path d="M -4 46 Q 12 56 4 68" stroke="#2A241D" strokeWidth="1.4" fill="none" />
      <circle cx="8" cy="-18" r="4" fill="#E6A48A" stroke="#2A241D" strokeWidth="1.1" />
      {/* Umbilical */}
      <path d="M 28 22 Q 50 40 64 64" stroke="#8E4F38" strokeWidth="1.3" fill="none" opacity="0.7" strokeLinecap="round" />
      {/* Hair */}
      <g stroke="#2A241D" strokeWidth="0.9" fill="none" opacity="0.7" strokeLinecap="round">
        <path d="M -48 -44 Q -42 -50 -36 -46" />
        <path d="M -34 -48 Q -28 -52 -22 -48" />
        <path d="M -20 -46 Q -14 -50 -8 -46" />
      </g>
    </g>
  );
}
