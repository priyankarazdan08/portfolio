/** Simple illustrations for panels that don't have a photo yet. */
export default function PanelArt({ kind }: { kind: string }) {
  if (kind === "healthy-hearts") {
    return (
      <svg viewBox="0 0 400 300" className="panel__art" role="img" aria-label="Illustration: a heart, a heartbeat line and chat bubbles">
        <rect x="40" y="46" width="170" height="54" rx="27" fill="rgba(255,255,255,0.16)" />
        <rect x="62" y="66" width="96" height="10" rx="5" fill="rgba(255,255,255,0.55)" />
        <rect x="190" y="200" width="170" height="54" rx="27" fill="rgba(255,255,255,0.28)" />
        <rect x="212" y="220" width="120" height="10" rx="5" fill="rgba(255,255,255,0.75)" />
        <path
          d="M200 222c-6-5-62-43-62-83 0-22 17-37 36-37 12 0 22 6 26 15 4-9 14-15 26-15 19 0 36 15 36 37 0 40-56 78-62 83z"
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinejoin="round"
          opacity="0.9"
          transform="translate(0 -40)"
        />
        <polyline
          points="20,160 120,160 140,130 160,190 180,110 200,175 215,160 380,160"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.65"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" className="panel__art" role="img" aria-label="Illustration: math symbols">
      <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.85">
        <path d="M70 90h50M95 65v50" />
        <path d="M290 80l40 40M330 80l-40 40" />
        <path d="M80 215h50" />
        <circle cx="105" cy="196" r="4" fill="#fff" />
        <circle cx="105" cy="234" r="4" fill="#fff" />
        <path d="M280 205h50M280 225h50" />
      </g>
      <text x="200" y="178" textAnchor="middle" fill="#fff" fontSize="96" fontWeight="600" opacity="0.9" fontFamily="Inter Tight Variable, sans-serif">π</text>
    </svg>
  );
}
