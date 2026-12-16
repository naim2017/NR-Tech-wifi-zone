"use client";

// Hand-built flat illustrations for NR Tech. One style everywhere:
// thick ink outlines, flat fills, NR red + electric lime.

import { useId } from "react";

const INK = "#0A1730";
const LIME = "#C6F432";
const RED = "#1769D6";
const ALERT = "#F2453D";
const RED_DARK = "#0F4794";
const WHITE = "#FFFFFF";
const GRAY = "#E2E5EA";
const SKIN = "#B5784F";
const HAIR = "#1A1A1D";
const CHAIR = "#272A31";
const BKASH = "#E2136E";

const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" };
const condensed = { fontFamily: "var(--font-barlow), sans-serif" };

const useSvgId = () => useId().replace(/[^a-zA-Z0-9]/g, "");

/* Young guy gaming at his desk, router next to the monitor. Seen from behind. */
export function HeroArt({ className = "" }) {
  const id = useSvgId();
  return (
    <svg viewBox="0 0 520 480" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`scr-${id}`}>
          <rect x="120" y="120" width="240" height="144" rx="4" />
        </clipPath>
      </defs>

      {/* Wall: game poster */}
      <g {...line}>
        <rect x="52" y="58" width="104" height="76" rx="6" fill={WHITE} />
        <rect x="76" y="83" width="56" height="27" rx="13.5" fill={RED} />
        <rect x="44" y="50" width="24" height="10" rx="2" fill={GRAY} strokeWidth="2" transform="rotate(-18 56 55)" />
        <rect x="140" y="50" width="24" height="10" rx="2" fill={GRAY} strokeWidth="2" transform="rotate(18 152 55)" />
      </g>
      <path d="M90 91v11M84.5 96.5h11" stroke={WHITE} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="114" cy="92.5" r="3.2" fill={WHITE} />
      <circle cx="121" cy="100.5" r="3.2" fill={WHITE} />

      {/* Wall: shelf with books */}
      <g {...line}>
        <rect x="300" y="50" width="11" height="30" rx="2" fill={RED} />
        <rect x="312" y="45" width="11" height="35" rx="2" fill={WHITE} />
        <rect x="324" y="56" width="11" height="24" rx="2" fill={INK} />
        <rect x="344" y="62" width="22" height="18" rx="3" fill={WHITE} />
        <rect x="292" y="80" width="88" height="7" rx="2" fill={WHITE} />
      </g>

      {/* Wall: clock at 2 o'clock */}
      <g {...line}>
        <circle cx="436" cy="88" r="28" fill={WHITE} />
        <path d="M436 88 L447 81.5" strokeWidth="4" fill="none" />
        <path d="M436 88 L436 69" fill="none" />
        <path d="M436 63v3M461 88h-3M436 113v-3M411 88h3" strokeWidth="2.5" fill="none" />
      </g>
      <circle cx="436" cy="88" r="3.2" fill={INK} />

      {/* Fiber socket and cable */}
      <path d="M489 208 C 489 248, 484 266, 472 282" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="478" y="178" width="22" height="30" rx="4" fill={WHITE} {...line} />
      <circle cx="489" cy="189" r="2.4" fill={INK} />
      <circle cx="489" cy="198" r="2.4" fill={INK} />

      {/* Floor */}
      <path d="M18 464H502" {...line} fill="none" />

      {/* Desk */}
      <g {...line}>
        <rect x="56" y="314" width="14" height="150" fill={WHITE} />
        <rect x="450" y="314" width="14" height="150" fill={WHITE} />
        <rect x="70" y="316" width="96" height="74" fill={GRAY} />
        <path d="M104 352h28" fill="none" />
        <rect x="30" y="300" width="460" height="16" rx="4" fill={WHITE} />
      </g>

      {/* Speaker */}
      <g {...line}>
        <rect x="58" y="224" width="38" height="76" rx="8" fill={WHITE} />
        <circle cx="77" cy="246" r="8" fill={GRAY} />
        <circle cx="77" cy="276" r="12" fill={GRAY} />
      </g>
      <circle cx="77" cy="276" r="4" fill={INK} />

      {/* Monitor */}
      <g {...line}>
        <rect x="226" y="274" width="28" height="22" fill={GRAY} />
        <rect x="194" y="292" width="92" height="9" rx="4" fill={GRAY} />
      </g>
      <rect x="106" y="106" width="268" height="172" rx="12" fill={INK} />
      <g clipPath={`url(#scr-${id})`}>
        <rect x="120" y="120" width="240" height="144" fill="#24304A" />
        <circle cx="224" cy="150" r="9" fill={LIME} />
        <polygon points="120,232 160,190 196,222 238,180 288,226 326,196 360,218 360,264 120,264" fill="#34446A" />
        <path d="M120 246 Q180 226 240 244 T360 240 V264 H120 Z" fill="#18213A" />
        <circle cx="306" cy="186" r="5" fill={ALERT} />
        <rect x="301" y="192" width="10" height="14" rx="3" fill={ALERT} />
        <g stroke={LIME} strokeWidth="2" strokeLinecap="round" fill="none">
          <circle cx="306" cy="194" r="12" />
          <path d="M306 176v7M306 205v7M288 194h7M317 194h7" />
        </g>
        <g fill={LIME}>
          <rect x="130" y="140" width="4" height="6" rx="1" />
          <rect x="136" y="136" width="4" height="10" rx="1" />
          <rect x="142" y="132" width="4" height="14" rx="1" />
          <rect x="148" y="128" width="4" height="18" rx="1" />
        </g>
        <text x="157" y="145" fill={LIME} fontSize="11" fontWeight="700" letterSpacing="1" style={condensed}>
          PING
        </text>
        <rect x="130" y="250" width="56" height="7" rx="2" fill="#3A1A1E" />
        <rect x="130" y="250" width="44" height="7" rx="2" fill={ALERT} />
        <text x="352" y="257" textAnchor="end" fill={WHITE} fontSize="11" fontWeight="700" style={condensed}>
          30 / 90
        </text>
      </g>

      {/* Keyboard + mouse */}
      <rect x="150" y="292" width="180" height="10" rx="3" fill={GRAY} {...line} />
      <ellipse cx="350" cy="298" rx="11" ry="7" fill={WHITE} {...line} />

      {/* Router with Wi-Fi waves */}
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M408 268 L398 230" />
        <path d="M456 268 L466 230" />
      </g>
      <circle cx="398" cy="228" r="4.5" fill={INK} />
      <circle cx="466" cy="228" r="4.5" fill={INK} />
      <rect x="390" y="266" width="84" height="34" rx="8" fill={WHITE} {...line} />
      <circle cx="406" cy="283" r="3.5" fill={LIME} stroke={INK} strokeWidth="1.5" />
      <circle cx="418" cy="283" r="3.5" fill={LIME} stroke={INK} strokeWidth="1.5" />
      <circle cx="430" cy="283" r="3.5" fill={LIME} stroke={INK} strokeWidth="1.5" />
      <circle cx="458" cy="283" r="3.5" fill={ALERT} stroke={INK} strokeWidth="1.5" />
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path className="animate-wave-1" d="M422.1 216.1 A14 14 0 0 1 441.9 216.1" />
        <path className="animate-wave-2" d="M412.2 206.2 A28 28 0 0 1 451.8 206.2" />
        <path className="animate-wave-3" d="M402.3 196.3 A42 42 0 0 1 461.7 196.3" />
      </g>

      {/* Arms reaching to keyboard and mouse */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M192 292 L150 340 L160 304" stroke={INK} strokeWidth="29" />
        <path d="M192 292 L150 340 L160 304" stroke={RED} strokeWidth="23" />
        <path d="M288 292 L330 340 L344 302" stroke={INK} strokeWidth="29" />
        <path d="M288 292 L330 340 L344 302" stroke={RED} strokeWidth="23" />
      </g>
      <circle cx="161" cy="300" r="9.5" fill={SKIN} {...line} />
      <circle cx="346" cy="297" r="9.5" fill={SKIN} {...line} />

      {/* Shoulders, hood, head, headphones */}
      <path d="M168 304 C170 284, 192 272, 214 270 H266 C288 272, 310 284, 312 304 Z" fill={RED} {...line} />
      <rect x="229" y="256" width="22" height="20" fill={SKIN} {...line} />
      <path d="M208 266 Q240 284 272 266 L280 290 H200 Z" fill={RED_DARK} {...line} />
      <ellipse cx="240" cy="234" rx="31" ry="35" fill={HAIR} {...line} />
      <path d="M222 214 Q232 206 244 210 M236 224 Q248 216 258 222" stroke="#3A3A40" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M205 232 C203 186, 277 186, 275 232" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <rect x="194" y="222" width="17" height="32" rx="8" fill={LIME} {...line} />
      <rect x="269" y="222" width="17" height="32" rx="8" fill={LIME} {...line} />

      {/* Gaming chair */}
      <rect x="186" y="262" width="108" height="170" rx="26" fill={CHAIR} {...line} />
      <rect x="204" y="280" width="12" height="134" rx="6" fill={RED} />
      <rect x="264" y="280" width="12" height="134" rx="6" fill={RED} />
      <circle cx="240" cy="302" r="9" fill={LIME} stroke={INK} strokeWidth="2.5" />
      <rect x="233" y="432" width="14" height="20" fill={CHAIR} {...line} />
      <path d="M192 455 H288" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <circle cx="194" cy="460" r="5" fill={INK} />
      <circle cx="240" cy="461" r="5" fill={INK} />
      <circle cx="286" cy="460" r="5" fill={INK} />
    </svg>
  );
}

/* Phone showing a successful bill payment, with coins around it. */
export function PayArt({ className = "", label = "Payment successful", amount = "700" }) {
  const id = useSvgId();
  const sparkle = (x, y, s) =>
    `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`;
  return (
    <svg viewBox="0 0 340 400" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`ps-${id}`}>
          <rect x="102" y="46" width="136" height="288" rx="16" />
        </clipPath>
      </defs>

      <path d={sparkle(52, 118, 14)} fill={WHITE} {...line} strokeWidth="2.5" />
      <path d={sparkle(298, 236, 12)} fill={LIME} {...line} strokeWidth="2.5" />
      <rect x="276" y="300" width="14" height="14" rx="2" fill={WHITE} {...line} strokeWidth="2.5" transform="rotate(20 283 307)" />
      <rect x="40" y="200" width="12" height="12" rx="2" fill={LIME} {...line} strokeWidth="2.5" transform="rotate(-15 46 206)" />

      <g {...line}>
        <circle cx="62" cy="300" r="28" fill={LIME} />
        <circle cx="62" cy="300" r="19" fill="none" strokeWidth="2" />
        <circle cx="284" cy="96" r="22" fill={LIME} />
        <circle cx="284" cy="96" r="14" fill="none" strokeWidth="2" />
      </g>
      <text x="62" y="310" textAnchor="middle" fontSize="26" fontWeight="700" fill={INK}>৳</text>
      <text x="284" y="104" textAnchor="middle" fontSize="20" fontWeight="700" fill={INK}>৳</text>

      <g transform="rotate(-7 170 190)">
        <rect x="92" y="30" width="156" height="320" rx="26" fill={INK} />
        <g clipPath={`url(#ps-${id})`}>
          <rect x="102" y="46" width="136" height="288" fill={WHITE} />
          <rect x="102" y="46" width="136" height="62" fill={BKASH} />
          <rect x="118" y="72" width="54" height="9" rx="4.5" fill={WHITE} opacity="0.9" />
          <circle cx="220" cy="76" r="9" fill={WHITE} opacity="0.9" />
        </g>
        <rect x="150" y="36" width="40" height="6" rx="3" fill="#2A2E36" />
        <circle cx="170" cy="148" r="28" fill={LIME} {...line} />
        <path d="M157 148 L166 158 L184 138" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="170" y="203" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>
          {label}
        </text>
        <text x="170" y="243" textAnchor="middle" fontSize="34" fontWeight="800" fill={INK} style={condensed}>
          ৳{amount}
        </text>
        <rect x="118" y="260" width="52" height="8" rx="4" fill={GRAY} />
        <rect x="192" y="260" width="30" height="8" rx="4" fill={GRAY} />
        <rect x="118" y="276" width="40" height="8" rx="4" fill={GRAY} />
        <rect x="180" y="276" width="42" height="8" rx="4" fill={GRAY} />
        <rect x="118" y="298" width="104" height="24" rx="12" fill={BKASH} />
      </g>
    </svg>
  );
}

/* Chat bubbles: a question, an answer, someone typing. */
export function FaqArt({ className = "" }) {
  return (
    <svg viewBox="0 0 300 230" className={className} aria-hidden="true">
      <path
        d="M38 20 H152 A18 18 0 0 1 170 38 V88 A18 18 0 0 1 152 106 H72 L44 128 L48 106 H38 A18 18 0 0 1 20 88 V38 A18 18 0 0 1 38 20 Z"
        fill={WHITE}
        {...line}
      />
      <text x="54" y="86" textAnchor="middle" fontSize="56" fontWeight="800" fill={RED} style={condensed}>
        ?
      </text>
      <rect x="84" y="44" width="66" height="9" rx="4.5" fill={GRAY} />
      <rect x="84" y="62" width="48" height="9" rx="4.5" fill={GRAY} />
      <rect x="84" y="80" width="58" height="9" rx="4.5" fill={GRAY} />

      <path
        d="M138 112 H262 A18 18 0 0 1 280 130 V176 A18 18 0 0 1 262 194 H256 L262 216 L232 194 H138 A18 18 0 0 1 120 176 V130 A18 18 0 0 1 138 112 Z"
        fill={LIME}
        {...line}
      />
      <circle cx="148" cy="138" r="11" fill={INK} />
      <path d="M142.5 138 L146.5 142 L154 134" fill="none" stroke={LIME} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="168" y="133" width="90" height="9" rx="4.5" fill={INK} opacity="0.85" />
      <rect x="140" y="156" width="118" height="9" rx="4.5" fill={INK} opacity="0.85" />
      <rect x="140" y="173" width="70" height="9" rx="4.5" fill={INK} opacity="0.85" />

      <rect x="26" y="150" width="72" height="36" rx="18" fill={RED} {...line} />
      <circle className="animate-wave-1" cx="46" cy="168" r="4.5" fill={WHITE} />
      <circle className="animate-wave-2" cx="62" cy="168" r="4.5" fill={WHITE} />
      <circle className="animate-wave-3" cx="78" cy="168" r="4.5" fill={WHITE} />
    </svg>
  );
}

/* A Wi-Fi router, for the call-to-action band. */
export function RouterArt({ className = "", wave = WHITE }) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <ellipse cx="120" cy="184" rx="92" ry="9" fill={INK} opacity="0.25" />
      <g fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round">
        <path d="M72 128 L58 58" />
        <path d="M168 128 L182 58" />
      </g>
      <circle cx="58" cy="56" r="7" fill={INK} />
      <circle cx="182" cy="56" r="7" fill={INK} />
      <rect x="40" y="122" width="160" height="56" rx="14" fill={WHITE} {...line} strokeWidth="3.5" />
      <path d="M40 158 H200" stroke={INK} strokeWidth="3" />
      <circle cx="68" cy="140" r="5" fill={LIME} stroke={INK} strokeWidth="2" />
      <circle cx="86" cy="140" r="5" fill={LIME} stroke={INK} strokeWidth="2" />
      <circle cx="104" cy="140" r="5" fill={LIME} stroke={INK} strokeWidth="2" />
      <circle cx="172" cy="140" r="5" fill={RED} stroke={INK} strokeWidth="2" />
      <g fill="none" stroke={wave} strokeWidth="7" strokeLinecap="round">
        <path className="animate-wave-1" d="M107.3 83.3 A18 18 0 0 1 132.7 83.3" />
        <path className="animate-wave-2" d="M94.5 70.5 A36 36 0 0 1 145.5 70.5" />
        <path className="animate-wave-3" d="M81.8 57.8 A54 54 0 0 1 158.2 57.8" />
      </g>
    </svg>
  );
}

/* Speed gauge, for the packages page. Drawn for a dark panel. */
export function SpeedArt({ className = "" }) {
  const ticks = [
    [70, 160, 60, 160],
    [79.4, 125, 70.7, 120],
    [105, 99.4, 100, 90.7],
    [140, 90, 140, 80],
    [175, 99.4, 180, 90.7],
    [200.6, 125, 209.3, 120],
    [210, 160, 220, 160],
  ];
  return (
    <svg viewBox="0 36 280 150" className={className} aria-hidden="true">
      <path d="M40 160 A100 100 0 0 1 240 160" fill="none" stroke="#2A2E36" strokeWidth="22" strokeLinecap="round" />
      <path d="M40 160 A100 100 0 0 1 190 73.4" fill="none" stroke={LIME} strokeWidth="22" strokeLinecap="round" />
      <path d="M190 73.4 A100 100 0 0 1 240 160" fill="none" stroke={RED} strokeWidth="22" strokeLinecap="round" />
      <g stroke={WHITE} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round">
        {ticks.map(([x1, y1, x2, y2]) => (
          <path key={`${x1}-${y1}`} d={`M${x1} ${y1} L${x2} ${y2}`} />
        ))}
      </g>
      <text x="112" y="142" textAnchor="middle" fontSize="30" fontWeight="800" fill={WHITE} style={condensed}>
        150
      </text>
      <text x="112" y="157" textAnchor="middle" fontSize="12" fontWeight="700" fill={LIME} style={condensed}>
        Mbps
      </text>
      <path d="M140 160 L203.9 115.3" stroke={WHITE} strokeWidth="6" strokeLinecap="round" />
      <circle cx="140" cy="160" r="13" fill={LIME} stroke={INK} strokeWidth="3" />
    </svg>
  );
}

/* Our hub feeding fiber to the 9 areas. A schematic, not a real map. Drawn for a dark panel. */
const NODES = [
  [230, 50],
  [345.7, 80.4],
  [407.3, 157.4],
  [385.9, 245],
  [291.6, 302.2],
  [168.4, 302.2],
  [74.1, 245],
  [52.7, 157.4],
  [114.3, 80.4],
];

export function CoverageArt({ className = "" }) {
  const id = useSvgId();
  return (
    <svg viewBox="0 0 460 350" className={className} aria-hidden="true">
      <defs>
        <pattern id={`dots-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1.2" fill={WHITE} opacity="0.14" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="350" fill={`url(#dots-${id})`} />
      <ellipse cx="230" cy="176" rx="180" ry="126" fill="none" stroke={WHITE} strokeOpacity="0.08" strokeWidth="2" />
      <g stroke={LIME} strokeWidth="2.5" strokeLinecap="round" fill="none">
        {NODES.map(([x, y]) => (
          <path key={`l-${x}`} className="flow" d={`M230 180 L${x} ${y}`} strokeDasharray="6 8" />
        ))}
      </g>
      <circle cx="230" cy="180" r="50" fill="none" stroke={LIME} strokeOpacity="0.3" strokeWidth="2" />
      <circle cx="230" cy="180" r="76" fill="none" stroke={LIME} strokeOpacity="0.14" strokeWidth="2" />
      {NODES.map(([x, y]) => (
        <circle key={`n-${x}`} cx={x} cy={y} r="10" fill={RED} stroke={WHITE} strokeWidth="3" />
      ))}
      <rect x="198" y="148" width="64" height="64" rx="16" fill={LIME} stroke={INK} strokeWidth="3" />
      <text x="230" y="192" textAnchor="middle" fontSize="30" fontWeight="800" fill={INK} style={condensed}>
        NR
      </text>
    </svg>
  );
}

/* Minimal line drawings that sit faintly behind each package card.
   One per home plan, showing what that speed is for; hotspot plans use the phone. */
const signal = (cx, cy, radii) => (
  <>
    <circle cx={cx} cy={cy} r="2.5" fill="currentColor" stroke="none" />
    {radii.map((r) => {
      const d = Math.round(r * 0.707 * 10) / 10;
      return <path key={r} d={`M${cx - d} ${cy - d} A${r} ${r} 0 0 1 ${cx + d} ${cy - d}`} />;
    })}
  </>
);

const PACKAGE_ART = {
  phone: (
    <>
      {signal(60, 24, [7, 14, 21])}
      <rect x="43" y="33" width="34" height="60" rx="8" />
      <path d="M54 85h12" />
    </>
  ),
  laptop: (
    <>
      {signal(60, 26, [7, 14, 21])}
      <rect x="28" y="36" width="64" height="44" rx="5" />
      <path d="M14 86h92l-6 6H20z" />
    </>
  ),
  tv: (
    <>
      {signal(60, 23, [6, 12, 18])}
      <rect x="18" y="32" width="84" height="52" rx="6" />
      <path d="M53 48l18 10-18 10zM60 84v8M46 93h28" />
    </>
  ),
  gamepad: (
    <>
      {signal(60, 32, [7, 14, 21])}
      <path d="M36 46h48c12 0 20 14 22 30 1 10-3 16-10 16-8 0-12-13-20-13H44c-8 0-12 13-20 13-7 0-11-6-10-16 2-16 10-30 22-30z" />
      <path d="M39 57v14M32 64h14" />
      <circle cx="79" cy="60" r="3.5" />
      <circle cx="87" cy="69" r="3.5" />
    </>
  ),
  devices: (
    <>
      {signal(60, 23, [6, 12, 18])}
      <rect x="10" y="32" width="72" height="48" rx="5" />
      <path d="M46 80v11M32 93h28" />
      <rect x="88" y="48" width="24" height="45" rx="6" />
      <path d="M96 86h8" />
    </>
  ),
  rocket: (
    <>
      <path d="M60 4c15 11 21 30 17 62H43C39 34 45 15 60 4z" />
      <circle cx="60" cy="34" r="8" />
      <path d="M42 48L28 66v14l16-10M78 48l14 18v14L76 70" />
      <path d="M51 72c0 10 9 17 9 22 0-5 9-12 9-22" />
      <path d="M16 24v20M104 30v16M14 56v8" />
    </>
  ),
};

const PLAN_ART = { p1: "phone", p2: "laptop", p3: "tv", p4: "gamepad", p5: "devices", p6: "rocket" };

export function PackageArt({ id, className = "" }) {
  return (
    <svg
      viewBox="0 0 120 96"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PACKAGE_ART[PLAN_ART[id] || "phone"]}
    </svg>
  );
}
