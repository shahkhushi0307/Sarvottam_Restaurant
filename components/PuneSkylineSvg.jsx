export default function PuneSkylineSvg({ phaseIndex = 0 }) {
  // Hinjawadi IT Park towers, tech parks, hills of Pune (Baner/Hinjawadi ridges)
  // Window lights turn on during evening and night!
  const isNight = phaseIndex === 3;
  const isEvening = phaseIndex === 2;
  const windowFill = isNight
    ? "#fef08a"
    : isEvening
    ? "#fed7aa"
    : "rgba(255,255,255,0.4)";
  const windowOpacity = isNight ? 0.95 : isEvening ? 0.75 : 0.25;

  return (
    <svg
      className="pune-skyline-svg"
      viewBox="0 0 1440 380"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Mountain Ridges (Pune / Hinjawadi Hills) */}
      <path
        d="M0 240 Q180 160 380 200 T780 170 T1180 210 Q1340 180 1440 220 L1440 380 L0 380 Z"
        className="skyline-hills-back"
      />
      <path
        d="M0 270 Q240 210 520 250 T1040 230 Q1280 220 1440 260 L1440 380 L0 380 Z"
        className="skyline-hills-front"
      />

      {/* Pune Hinjawadi Tech Park Buildings & Towers */}
      {/* Tower 1 (IT Hub with antenna) */}
      <rect x="60" y="160" width="70" height="220" rx="3" className="skyline-building-main" />
      <line x1="95" y1="120" x2="95" y2="160" stroke="currentColor" strokeWidth="3" />
      <circle cx="95" cy="118" r="3" fill="#ef4444" opacity={isNight ? 1 : 0.4} />

      {/* Tower 2 (Modern Stepped Tech Park) */}
      <rect x="145" y="190" width="95" height="190" rx="4" className="skyline-building-accent" />
      <rect x="165" y="170" width="55" height="20" rx="2" className="skyline-building-accent" />

      {/* Tower 3 (Wipro Circle Style Round Tower) */}
      <rect x="260" y="140" width="80" height="240" rx="6" className="skyline-building-main" />
      <path d="M260 140 Q300 120 340 140 Z" fill="currentColor" opacity="0.3" />

      {/* Mid IT Park Blocks */}
      <rect x="360" y="210" width="110" height="170" rx="4" className="skyline-building-accent" />
      <rect x="490" y="175" width="85" height="205" rx="3" className="skyline-building-main" />

      {/* Hinjawadi Flyover Bridge / Metro Pillar Curve */}
      <path
        d="M520 310 C620 290 740 290 850 310"
        stroke="currentColor"
        strokeWidth="6"
        opacity="0.35"
      />
      <line x1="600" y1="300" x2="600" y2="380" stroke="currentColor" strokeWidth="6" opacity="0.4" />
      <line x1="720" y1="298" x2="720" y2="380" stroke="currentColor" strokeWidth="6" opacity="0.4" />
      <line x1="820" y1="306" x2="820" y2="380" stroke="currentColor" strokeWidth="6" opacity="0.4" />

      {/* Central Highrise (Quadron / Embassy TechZone style) */}
      <rect x="850" y="130" width="90" height="250" rx="4" className="skyline-building-main" />
      <line x1="895" y1="90" x2="895" y2="130" stroke="currentColor" strokeWidth="3" />
      <circle cx="895" cy="88" r="3" fill="#ef4444" opacity={isNight ? 1 : 0.4} />

      {/* Stepped Corporate Towers */}
      <rect x="960" y="165" width="120" height="215" rx="4" className="skyline-building-accent" />
      <rect x="1100" y="185" width="85" height="195" rx="3" className="skyline-building-main" />
      <rect x="1205" y="150" width="75" height="230" rx="3" className="skyline-building-accent" />
      <rect x="1300" y="200" width="100" height="180" rx="4" className="skyline-building-main" />

      {/* Office Illuminated Window Lights that glow at sunset and night */}
      <g fill={windowFill} opacity={windowOpacity}>
        {/* Tower 1 windows */}
        <rect x="75" y="180" width="8" height="6" />
        <rect x="90" y="180" width="8" height="6" />
        <rect x="105" y="180" width="8" height="6" />
        <rect x="75" y="200" width="8" height="6" />
        <rect x="90" y="200" width="8" height="6" />
        <rect x="105" y="200" width="8" height="6" />
        <rect x="75" y="220" width="8" height="6" />
        <rect x="105" y="220" width="8" height="6" />

        {/* Tower 2 windows */}
        <rect x="160" y="210" width="12" height="6" />
        <rect x="180" y="210" width="12" height="6" />
        <rect x="200" y="210" width="12" height="6" />
        <rect x="160" y="230" width="12" height="6" />
        <rect x="180" y="230" width="12" height="6" />
        <rect x="200" y="230" width="12" height="6" />

        {/* Central Highrise windows */}
        <rect x="865" y="150" width="10" height="7" />
        <rect x="885" y="150" width="10" height="7" />
        <rect x="905" y="150" width="10" height="7" />
        <rect x="865" y="170" width="10" height="7" />
        <rect x="885" y="170" width="10" height="7" />
        <rect x="905" y="170" width="10" height="7" />
        <rect x="865" y="190" width="10" height="7" />
        <rect x="885" y="190" width="10" height="7" />
        <rect x="905" y="190" width="10" height="7" />
        <rect x="865" y="210" width="10" height="7" />
        <rect x="885" y="210" width="10" height="7" />
        <rect x="905" y="210" width="10" height="7" />

        {/* Tower 1100 & 1205 windows */}
        <rect x="1115" y="205" width="10" height="6" />
        <rect x="1145" y="205" width="10" height="6" />
        <rect x="1115" y="225" width="10" height="6" />
        <rect x="1145" y="225" width="10" height="6" />
        <rect x="1220" y="175" width="10" height="6" />
        <rect x="1245" y="175" width="10" height="6" />
        <rect x="1220" y="195" width="10" height="6" />
        <rect x="1245" y="195" width="10" height="6" />
      </g>
    </svg>
  );
}
