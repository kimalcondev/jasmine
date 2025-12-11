const Skyline = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none overflow-hidden">
      <svg
        viewBox="0 0 1200 120"
        className="absolute bottom-0 w-full h-full"
        preserveAspectRatio="none"
      >
        {/* Background buildings - darker green */}
        <path
          fill="hsl(152 88% 25%)"
          d="M0,120 L0,85 L30,85 L30,70 L50,70 L50,85 L80,85 L80,55 L100,55 L100,40 L120,40 L120,55 L140,55 L140,85 L170,85 L170,65 L190,65 L190,50 L210,50 L210,65 L230,65 L230,85 L260,85 L260,75 L280,75 L280,60 L300,60 L300,45 L320,45 L320,60 L340,60 L340,75 L360,75 L360,85 L390,85 L390,55 L410,55 L410,35 L430,35 L430,55 L450,55 L450,85 L480,85 L480,70 L500,70 L500,55 L520,55 L520,70 L540,70 L540,85 L570,85 L570,60 L590,60 L590,40 L610,40 L610,60 L630,60 L630,85 L660,85 L660,75 L680,75 L680,55 L700,55 L700,75 L720,75 L720,85 L750,85 L750,50 L770,50 L770,30 L790,30 L790,50 L810,50 L810,85 L840,85 L840,65 L860,65 L860,50 L880,50 L880,65 L900,65 L900,85 L930,85 L930,70 L950,70 L950,55 L970,55 L970,70 L990,70 L990,85 L1020,85 L1020,60 L1040,60 L1040,45 L1060,45 L1060,60 L1080,60 L1080,85 L1110,85 L1110,75 L1130,75 L1130,60 L1150,60 L1150,75 L1170,75 L1170,85 L1200,85 L1200,120 Z"
          opacity="0.6"
        />
        {/* Foreground buildings - primary green */}
        <path
          fill="hsl(152 88% 34%)"
          d="M0,120 L0,95 L40,95 L40,80 L60,80 L60,95 L100,95 L100,70 L120,70 L120,55 L140,55 L140,70 L160,70 L160,95 L200,95 L200,85 L220,85 L220,65 L240,65 L240,85 L260,85 L260,95 L300,95 L300,75 L320,75 L320,60 L340,60 L340,75 L360,75 L360,95 L400,95 L400,80 L420,80 L420,50 L440,50 L440,80 L460,80 L460,95 L500,95 L500,85 L520,85 L520,70 L540,70 L540,85 L560,85 L560,95 L600,95 L600,75 L620,75 L620,55 L640,55 L640,75 L660,75 L660,95 L700,95 L700,80 L720,80 L720,65 L740,65 L740,80 L760,80 L760,95 L800,95 L800,85 L820,85 L820,60 L840,60 L840,85 L860,85 L860,95 L900,95 L900,70 L920,70 L920,50 L940,50 L940,70 L960,70 L960,95 L1000,95 L1000,80 L1020,80 L1020,65 L1040,65 L1040,80 L1060,80 L1060,95 L1100,95 L1100,85 L1120,85 L1120,75 L1140,75 L1140,85 L1160,85 L1160,95 L1200,95 L1200,120 Z"
        />
      </svg>
      
      {/* Decorative elements */}
      <div className="absolute bottom-8 left-16 opacity-40">
        <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
          <path
            d="M20 0 L20 35 M10 45 L30 45 M5 50 L35 50 M15 35 L15 45 M25 35 L25 45"
            stroke="hsl(152 88% 34%)"
            strokeWidth="2"
          />
          <circle cx="20" cy="20" r="8" fill="none" stroke="hsl(152 88% 34%)" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Books illustration */}
      <div className="absolute bottom-6 right-24 opacity-50">
        <svg width="60" height="50" viewBox="0 0 60 50" fill="none">
          <rect x="5" y="10" width="12" height="40" rx="1" stroke="hsl(152 88% 34%)" strokeWidth="2" fill="none" />
          <rect x="20" y="5" width="12" height="45" rx="1" stroke="hsl(152 88% 34%)" strokeWidth="2" fill="none" />
          <rect x="35" y="15" width="12" height="35" rx="1" stroke="hsl(152 88% 34%)" strokeWidth="2" fill="none" />
          <rect x="50" y="8" width="8" height="42" rx="1" stroke="hsl(152 88% 34%)" strokeWidth="2" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default Skyline;
