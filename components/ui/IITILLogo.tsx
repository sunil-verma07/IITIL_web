interface IITILLogoProps {
  size?: number;
  showTagline?: boolean;
  className?: string;
}

export default function IITILLogo({
  size = 32,
  showTagline = false,
  className = "",
}: IITILLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden
      >
        <circle
          cx="16"
          cy="16"
          r="15"
          fill="rgba(37,99,235,0.15)"
          stroke="rgba(37,99,235,0.4)"
          strokeWidth="1"
        />
        <path
          d="M16 8 C20 8, 24 12, 22 16 C20 20, 14 20, 12 16 C10 12, 14 8, 16 10 C18 12, 16 15, 14 14"
          stroke="#2563eb"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="14" cy="14" r="1.5" fill="#2563eb" />
      </svg>
      <div className="flex flex-col">
        <span
          className="font-semibold text-white leading-none tracking-tight"
          style={{ fontSize: size * 0.75 }}
        >
          IITIL
        </span>
        {showTagline && (
          <span className="text-[10px] text-white/40 tracking-widest uppercase leading-tight mt-0.5">
            a yaka brand
          </span>
        )}
      </div>
    </div>
  );
}
