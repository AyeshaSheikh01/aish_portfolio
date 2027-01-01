function ParallelMotif() {
  return (
    <svg
      viewBox="0 0 480 200"
      className="w-full h-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="p-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="480" height="200" fill="url(#p-grid)" />
      {/* Connecting lines */}
      <path d="M126 100 H188" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M292 100 H354" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M90 100 H188" stroke="var(--accent-ink)" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 4" />
      {/* Stage 1 */}
      <rect x="34" y="64" width="92" height="72" rx="3" stroke="currentColor" strokeOpacity="0.22" fill="var(--bg-secondary)" />
      <text x="80" y="96" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="JetBrains Mono, monospace">STAGE 01</text>
      <text x="80" y="114" textAnchor="middle" fill="currentColor" fillOpacity="0.92" fontSize="11" fontFamily="Space Grotesk, sans-serif">Understand</text>
      {/* Stage 2 */}
      <rect x="190" y="54" width="102" height="92" rx="3" stroke="var(--accent-ink)" strokeOpacity="0.65" fill="var(--bg-secondary)" />
      <text x="241" y="94" textAnchor="middle" fill="var(--accent-ink)" fontSize="9" fontFamily="JetBrains Mono, monospace">STAGE 02</text>
      <text x="241" y="114" textAnchor="middle" fill="currentColor" fillOpacity="0.95" fontSize="11.5" fontFamily="Space Grotesk, sans-serif">Consequence</text>
      {/* Stage 3 */}
      <rect x="356" y="64" width="92" height="72" rx="3" stroke="currentColor" strokeOpacity="0.22" fill="var(--bg-secondary)" />
      <text x="402" y="96" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="JetBrains Mono, monospace">STAGE 03</text>
      <text x="402" y="114" textAnchor="middle" fill="currentColor" fillOpacity="0.92" fontSize="11" fontFamily="Space Grotesk, sans-serif">Decision</text>
      {/* Flow markers */}
      <circle cx="158" cy="100" r="3" fill="var(--accent-ink)" />
      <circle cx="324" cy="100" r="3" fill="var(--accent-ink)" />
    </svg>
  );
}

function SignBridgeMotif() {
  // Minimal abstract 21-point hand landmark topology schematic
  const pts = [
    [240, 162], // wrist
    [212, 146], [192, 126], [176, 108], [164, 92], // thumb
    [220, 110], [216, 80], [214, 58], [213, 40], // index
    [238, 104], [239, 72], [240, 48], [241, 30], // middle
    [256, 109], [261, 80], [265, 58], [268, 42], // ring
    [272, 120], [282, 98], [290, 82], [296, 68], // pinky
  ];
  const edges = [
    [0,1],[1,2],[2,3],[3,4],
    [0,5],[5,6],[6,7],[7,8],
    [0,9],[9,10],[10,11],[11,12],
    [0,13],[13,14],[14,15],[15,16],
    [0,17],[17,18],[18,19],[19,20],
    [5,9],[9,13],[13,17],
  ];

  return (
    <svg viewBox="0 0 480 200" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id="sb-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="480" height="200" fill="url(#sb-grid)" />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={pts[a][0]}
          y1={pts[a][1]}
          x2={pts[b][0]}
          y2={pts[b][1]}
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
      ))}
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === 0 || i === 4 || i === 8 || i === 12 || i === 16 || i === 20 ? 3.4 : 2.2}
          fill={i === 0 || i === 8 || i === 12 ? 'var(--accent-ink)' : 'currentColor'}
          fillOpacity={i === 0 || i === 8 || i === 12 ? 0.95 : 0.6}
        />
      ))}
      <rect x="136" y="20" width="208" height="160" rx="2" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="4 4" />
    </svg>
  );
}

function NumlMotif() {
  return (
    <svg viewBox="0 0 480 200" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id="nm-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="480" height="200" fill="url(#nm-grid)" />
      {/* Abstract campus coordinate grid / paths */}
      <path d="M60 150 C140 130, 170 60, 260 80 C330 96, 360 55, 420 62" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" />
      <path d="M90 48 L220 136 L345 104" stroke="var(--accent-ink)" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="260" cy="80" r="28" stroke="currentColor" strokeOpacity="0.12" />
      <circle cx="260" cy="80" r="14" stroke="var(--accent-ink)" strokeOpacity="0.4" />
      <circle cx="260" cy="80" r="4" fill="var(--accent-ink)" />
      <circle cx="90" cy="48" r="3" fill="currentColor" fillOpacity="0.55" />
      <circle cx="220" cy="136" r="3" fill="currentColor" fillOpacity="0.55" />
      <circle cx="345" cy="104" r="3" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

function LegalMotif() {
  return (
    <svg viewBox="0 0 480 200" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id="lg-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="480" height="200" fill="url(#lg-grid)" />
      {/* Stacked document retrieval planes */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${90 + i * 26}, ${44 + i * 10})`}>
          <rect
            width="136"
            height="100"
            rx="2"
            stroke="currentColor"
            strokeOpacity={0.14 + i * 0.12}
            fill="var(--bg-secondary)"
          />
          <line x1="18" y1="26" x2="108" y2="26" stroke="currentColor" strokeOpacity="0.18" />
          <line x1="18" y1="44" x2="96" y2="44" stroke="currentColor" strokeOpacity="0.18" />
          <line x1="18" y1="62" x2="114" y2="62" stroke={i === 2 ? 'var(--accent-ink)' : 'currentColor'} strokeOpacity={i === 2 ? 0.65 : 0.18} />
        </g>
      ))}
      <path d="M278 114 H348" stroke="var(--accent-ink)" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="348" y="88" width="66" height="52" rx="2" stroke="var(--accent-ink)" strokeOpacity="0.5" fill="var(--bg-secondary)" />
      <circle cx="381" cy="114" r="5" fill="var(--accent-ink)" />
    </svg>
  );
}

function BossifyMotif() {
  return (
    <svg viewBox="0 0 480 200" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id="bs-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="480" height="200" fill="url(#bs-grid)" />
      {/* Minimal concentric API signal rings */}
      <circle cx="240" cy="100" r="68" stroke="currentColor" strokeOpacity="0.12" />
      <circle cx="240" cy="100" r="46" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
      <circle cx="240" cy="100" r="24" stroke="var(--accent-ink)" strokeOpacity="0.65" />
      <circle cx="240" cy="100" r="5" fill="var(--accent-ink)" />
      <line x1="72" y1="100" x2="172" y2="100" stroke="currentColor" strokeOpacity="0.2" />
      <line x1="308" y1="100" x2="408" y2="100" stroke="currentColor" strokeOpacity="0.2" />
    </svg>
  );
}

export default function ProjectMotif({ motif }) {
  switch (motif) {
    case 'parallel':
      return <ParallelMotif />;
    case 'signbridge':
      return <SignBridgeMotif />;
    case 'numl':
      return <NumlMotif />;
    case 'legal':
      return <LegalMotif />;
    case 'bossify':
      return <BossifyMotif />;
    default:
      return <ParallelMotif />;
  }
}
