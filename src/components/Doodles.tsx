export function Seal({ size = 80, id = "seal", className = "", style }: { size?: number; id?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 80 80" className={className} style={style}>
      <defs>
        <radialGradient id={id} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#D2564B" />
          <stop offset="0.55" stopColor="#B83A32" />
          <stop offset="1" stopColor="#7E241E" />
        </radialGradient>
      </defs>
      <path d="M40 4C58 3 74 14 76 32C79 50 70 70 52 76C34 81 12 74 6 56C0 38 8 12 26 7C31 5 35 4 40 4Z" fill={`url(#${id})`} />
      <circle cx="40" cy="40" r="24" fill="none" stroke="rgba(60,10,8,0.28)" strokeWidth="1.5" />
      <text x="41" y="47" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="600" fontSize="18" fill="#E9877D">LCH</text>
      <text x="40" y="46" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="600" fontSize="18" fill="#6E1E19">LCH</text>
    </svg>
  );
}

export function Sparkle({ size = 22, fill = "none", stroke = "#1D3B6E", className = "" }: { size?: number; fill?: string; stroke?: string; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M12 2C13 8 16 11 22 12C16 13 13 16 12 22C11 16 8 13 2 12C8 11 11 8 12 2Z" fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ className = "", color = "#1D3B6E" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden="true" width="40" height="36" viewBox="0 0 40 36" className={className}>
      <path d="M2 6C18 4 32 12 34 30M34 30L28 25M34 30L38 23" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CapIcon({ color = "#F7F4EC" }: { color?: string }) {
  return (
    <svg aria-hidden="true" width="26" height="22" viewBox="0 0 26 22">
      <path d="M13 3L24 8L13 13L2 8Z" fill="none" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M7 10.5V15C7 17 19 17 19 15V10.5" fill="none" stroke={color} strokeWidth="1.3" />
      <path d="M24 8V14" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}
