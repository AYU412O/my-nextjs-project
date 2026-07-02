import { cn } from "@/lib/utils";

export function BrandLogo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6faf52" />
            <stop offset="100%" stopColor="#4c8c4a" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e49b25" />
            <stop offset="100%" stopColor="#c8a44d" />
          </linearGradient>
        </defs>
        {/* Sacred circle */}
        <circle cx="24" cy="24" r="22" fill="none" stroke="#c8a44d" strokeWidth="1" opacity="0.35" />
        {/* Leaf / organic shape (no lotus) */}
        <path
          d="M24 8 C32 14, 36 22, 24 40 C12 22, 16 14, 24 8 Z"
          fill="url(#leafGrad)"
        />
        <path
          d="M24 10 C30 16, 33 23, 24 38"
          fill="none"
          stroke="#fff8f0"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Center vein */}
        <path d="M24 12 L24 38" stroke="#3a5a36" strokeWidth="0.8" opacity="0.4" />
        {/* Gold droplet — amrut (nectar) */}
        <circle cx="24" cy="24" r="3.2" fill="url(#goldGrad)" />
        <circle cx="24" cy="24" r="3.2" fill="none" stroke="#fff8f0" strokeWidth="0.6" opacity="0.6" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-devanagari text-[15px] font-normal text-[#4c8c4a] tracking-wide">
            अमृतांग आयुर्वेद
          </span>
          <span className="font-serif text-[17px] font-bold tracking-[0.12em] text-[#2a2419] -mt-0.5">
            AMRUTANG
          </span>
        </div>
      )}
    </div>
  );
}
