/**
 * OrbitalGraphic — Lightweight SVG + CSS animated orbital mesh.
 *
 * Uses CSS keyframes in `src/index.css` which automatically respect
 * `prefers-reduced-motion: reduce`.
 */
export default function OrbitalGraphic() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center sm:max-w-[360px] lg:max-w-[480px]"
    >
      {/* ── Ambient Blue & Lime Depth Glows ─────────────────── */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-brand-blue/15 blur-3xl animate-pulse-soft" />
      <div className="pointer-events-none absolute inset-16 rounded-full bg-brand-accent/10 blur-2xl" />

      {/* ── Floating Orbital SVG Mesh ───────────────────────── */}
      <svg
        viewBox="0 0 480 480"
        fill="none"
        className="relative z-10 h-full w-full animate-float-slow"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7296FF" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#111728" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#080B15" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="orbitBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7296FF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#263148" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#7296FF" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="orbitAccentGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D8FA82" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#263148" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#7296FF" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Subtle radial backdrop */}
        <circle cx="240" cy="240" r="190" fill="url(#coreGlow)" />

        {/* Static structural crosshairs & mesh ring */}
        <line
          x1="240"
          y1="26"
          x2="240"
          y2="454"
          stroke="#263148"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="4 6"
        />
        <line
          x1="26"
          y1="240"
          x2="454"
          y2="240"
          stroke="#263148"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="4 6"
        />
        <circle
          cx="240"
          cy="240"
          r="212"
          stroke="#263148"
          strokeWidth="1"
          strokeOpacity="0.4"
        />

        {/* Tilted orbital ellipses for depth */}
        <ellipse
          cx="240"
          cy="240"
          rx="202"
          ry="82"
          transform="rotate(-24 240 240)"
          stroke="url(#orbitBlueGrad)"
          strokeWidth="1.25"
        />
        <ellipse
          cx="240"
          cy="240"
          rx="202"
          ry="82"
          transform="rotate(34 240 240)"
          stroke="url(#orbitAccentGrad)"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />

        {/* Outer rotating ring + particles */}
        <g
          className="animate-orbit-slow"
          style={{ transformOrigin: '240px 240px' }}
        >
          <circle
            cx="240"
            cy="240"
            r="176"
            stroke="#263148"
            strokeWidth="1.25"
            strokeDasharray="8 8"
          />
          {/* Orbiting blue node */}
          <circle cx="240" cy="64" r="5" fill="#7296FF" />
          <circle cx="240" cy="64" r="11" fill="#7296FF" fillOpacity="0.2" />
          {/* Opposite subtle node */}
          <circle cx="240" cy="416" r="3.5" fill="#ADB8CF" fillOpacity="0.65" />
        </g>

        {/* Middle counter-rotating ring + lime node */}
        <g
          className="animate-orbit-medium"
          style={{ transformOrigin: '240px 240px' }}
        >
          <circle
            cx="240"
            cy="240"
            r="132"
            stroke="url(#orbitBlueGrad)"
            strokeWidth="1.5"
          />
          <circle cx="372" cy="240" r="5.5" fill="#D8FA82" />
          <circle cx="372" cy="240" r="13" fill="#D8FA82" fillOpacity="0.22" />
          <circle cx="108" cy="240" r="3" fill="#7296FF" fillOpacity="0.8" />
        </g>

        {/* Inner fast-rotating ring + micro particles */}
        <g
          className="animate-orbit-fast"
          style={{ transformOrigin: '240px 240px' }}
        >
          <circle
            cx="240"
            cy="240"
            r="86"
            stroke="#263148"
            strokeWidth="1.25"
            strokeDasharray="3 7"
          />
          <circle cx="240" cy="154" r="3.5" fill="#D8FA82" />
          <circle cx="179" cy="301" r="2.5" fill="#7296FF" />
        </g>

        {/* Central Core Node */}
        <circle
          cx="240"
          cy="240"
          r="46"
          fill="#111728"
          stroke="#263148"
          strokeWidth="1.5"
        />
        <circle
          cx="240"
          cy="240"
          r="32"
          fill="#080B15"
          stroke="#7296FF"
          strokeOpacity="0.5"
          strokeWidth="1.25"
        />
        <path
          d="M230 231C230 229.895 230.895 229 232 229H240.5C246.851 229 252 234.149 252 240.5C252 246.851 246.851 252 240.5 252H232C230.895 252 230 251.105 230 250V231Z"
          stroke="#D8FA82"
          strokeWidth="2.2"
        />
        <circle cx="240" cy="240.5" r="4" fill="#7296FF" />

        {/* Ambient static depth particles */}
        <circle cx="88" cy="112" r="2" fill="#7296FF" fillOpacity="0.55" />
        <circle cx="394" cy="126" r="2" fill="#D8FA82" fillOpacity="0.5" />
        <circle cx="382" cy="378" r="2.5" fill="#7296FF" fillOpacity="0.45" />
        <circle cx="96" cy="364" r="1.75" fill="#ADB8CF" fillOpacity="0.4" />
      </svg>
    </div>
  )
}
