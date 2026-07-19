"use client";


/**

 * 3D-styled inline SVG icons. No external assets, no emoji.

 * Each icon uses gradients + highlights + drop shadow to feel dimensional.

 */


type IconProps = { className?: string };


const baseDefs = (id: string) => (

  <defs>

    <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">

      <stop offset="0%" stopColor="#34D399" />

      <stop offset="100%" stopColor="#059669" />

    </linearGradient>

    <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">

      <stop offset="0%" stopColor="#10B981" />

      <stop offset="100%" stopColor="#047857" />

    </linearGradient>

    <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">

      <stop offset="0%" stopColor="#6EE7B7" />

      <stop offset="100%" stopColor="#34D399" />

    </linearGradient>

    <radialGradient id={`${id}-shine`} cx="0.3" cy="0.25" r="0.5">

      <stop offset="0%" stopColor="white" stopOpacity="0.55" />

      <stop offset="100%" stopColor="white" stopOpacity="0" />

    </radialGradient>

    <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">

      <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.25" />

    </filter>

  </defs>

);


/* ============================================================

   🎓 GRADUATION CAP

   ============================================================ */

export function GraduationCap3D({ className = "" }: IconProps) {

  return (

    <svg viewBox="0 0 64 64" className={className} fill="none">

      {baseDefs("cap")}

      <g filter="url(#cap-shadow)">

        {/* Cap base (mortarboard) */}

        <polygon points="32,16 60,26 32,36 4,26" fill="url(#cap-top)" />

        {/* Cap top highlight */}

        <polygon points="32,16 60,26 32,26 4,26" fill="url(#cap-shine)" />

        {/* Cap underside */}

        <polygon points="4,26 32,36 60,26 32,30" fill="url(#cap-side)" />

        {/* Cap headband */}

        <ellipse cx="32" cy="38" rx="14" ry="5" fill="url(#cap-body)" />

        <ellipse cx="32" cy="37" rx="14" ry="4" fill="url(#cap-shine)" />

        {/* Tassel cord */}

        <path

          d="M 50 24 Q 54 30, 52 38 L 52 46"

          stroke="#FCD34D"

          strokeWidth="1.5"

          strokeLinecap="round"

          fill="none"

        />

        {/* Tassel ball */}

        <circle cx="52" cy="48" r="2.5" fill="#F59E0B" />

        <path d="M 50 48 L 49 53 M 52 48 L 52 54 M 54 48 L 55 53" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" />

      </g>

    </svg>

  );

}


/* ============================================================

   🏥 HOSPITAL

   ============================================================ */

export function Hospital3D({ className = "" }: IconProps) {

  return (

    <svg viewBox="0 0 64 64" className={className} fill="none">

      {baseDefs("hosp")}

      <g filter="url(#hosp-shadow)">

        {/* Building body */}

        <rect x="10" y="20" width="44" height="36" rx="3" fill="url(#hosp-body)" />

        {/* Top face / roof highlight */}

        <rect x="10" y="20" width="44" height="4" rx="2" fill="url(#hosp-top)" />

        {/* Side shadow for depth */}

        <rect x="48" y="20" width="6" height="36" fill="url(#hosp-side)" opacity="0.6" />

        {/* Windows grid */}

        {[0, 1, 2].map((col) =>

          [0, 1].map((row) => (

            <rect

              key={`${col}-${row}`}

              x={14 + col * 10}

              y={26 + row * 9}

              width="6"

              height="6"

              rx="1"

              fill="#ECFDF5"

              opacity="0.85"

            />

          ))

        )}

        {/* Door */}

        <rect x="28" y="44" width="8" height="12" rx="1" fill="#065F46" />

        <rect x="28" y="44" width="8" height="3" rx="1" fill="url(#hosp-top)" />

        {/* Red cross emblem */}

        <circle cx="32" cy="34" r="6" fill="white" />

        <rect x="30" y="30" width="4" height="8" rx="0.5" fill="#EF4444" />

        <rect x="28" y="32" width="8" height="4" rx="0.5" fill="#EF4444" />

        {/* Roof base shine */}

        <rect x="10" y="20" width="44" height="2" fill="url(#hosp-shine)" />

      </g>

    </svg>

  );

}


/* ============================================================

   🏛 LANDMARK / GOVERNMENT

   ============================================================ */

export function Landmark3D({ className = "" }: IconProps) {

  return (

    <svg viewBox="0 0 64 64" className={className} fill="none">

      {baseDefs("land")}

      <g filter="url(#land-shadow)">

        {/* Steps base */}

        <rect x="6" y="50" width="52" height="3" rx="1" fill="url(#land-side)" />

        <rect x="6" y="54" width="52" height="3" rx="1" fill="url(#land-side)" opacity="0.7" />

        {/* Pediment (triangle) */}

        <polygon points="6,24 32,12 58,24" fill="url(#land-top)" />

        {/* Architrave */}

        <rect x="8" y="24" width="48" height="4" fill="url(#land-body)" />

        <rect x="8" y="24" width="48" height="1.5" fill="url(#land-shine)" />

        {/* Columns */}

        {[0, 1, 2, 3, 4].map((i) => (

          <g key={i}>

            <rect

              x={10 + i * 10}

              y="28"

              width="6"

              height="20"

              rx="0.5"

              fill="url(#land-body)"

            />

            {/* column highlight */}

            <rect

              x={10 + i * 10}

              y="28"

              width="1.5"

              height="20"

              fill="url(#land-shine)"

            />

            {/* column capital */}

            <rect x={9 + i * 10} y="27" width="8" height="1.5" fill="url(#land-top)" />

            <rect x={9 + i * 10} y="48" width="8" height="2" fill="url(#land-top)" />

          </g>

        ))}

        {/* Pediment highlight */}

        <polygon points="6,24 32,12 32,18 18,24" fill="url(#land-shine)" opacity="0.5" />

      </g>

    </svg>

  );

}


/* ============================================================

   🎧 HEADPHONES

   ============================================================ */

export function Headphones3D({ className = "" }: IconProps) {

  return (

    <svg viewBox="0 0 64 64" className={className} fill="none">

      {baseDefs("hp")}

      <g filter="url(#hp-shadow)">

        {/* Headband arc */}

        <path

          d="M 10 38 Q 10 16, 32 16 Q 54 16, 54 38"

          stroke="url(#hp-body)"

          strokeWidth="5"

          strokeLinecap="round"

          fill="none"

        />

        {/* Headband highlight */}

        <path

          d="M 12 32 Q 14 18, 32 18"

          stroke="url(#hp-shine)"

          strokeWidth="2"

          strokeLinecap="round"

          fill="none"

        />

        {/* Left earcup */}

        <rect x="6" y="34" width="14" height="20" rx="4" fill="url(#hp-body)" />

        <rect x="6" y="34" width="14" height="4" rx="4" fill="url(#hp-top)" />

        <circle cx="13" cy="44" r="4" fill="#065F46" />

        <circle cx="13" cy="44" r="2.5" fill="url(#hp-shine)" opacity="0.4" />

        {/* Right earcup */}

        <rect x="44" y="34" width="14" height="20" rx="4" fill="url(#hp-body)" />

        <rect x="44" y="34" width="14" height="4" rx="4" fill="url(#hp-top)" />

        <circle cx="51" cy="44" r="4" fill="#065F46" />

        <circle cx="51" cy="44" r="2.5" fill="url(#hp-shine)" opacity="0.4" />

        {/* Mic arm */}

        <path

          d="M 18 48 Q 20 56, 28 56"

          stroke="url(#hp-body)"

          strokeWidth="2.5"

          strokeLinecap="round"

          fill="none"

        />

        <circle cx="29" cy="56" r="2" fill="#FCD34D" />

      </g>

    </svg>

  );

}