import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

const Logo = ({ className }: LogoProps) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative w-14 h-14">
        {/* Outer ring */}
        <svg viewBox="0 0 60 60" className="w-full h-full animate-pulse-soft">
          <circle
            cx="30"
            cy="30"
            r="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary"
          />
          {/* Inner spiral/globe design */}
          <path
            d="M30 8 C45 15, 50 30, 45 42 C40 50, 30 52, 20 48 C12 44, 8 34, 12 22 C16 12, 25 8, 30 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-foreground"
          />
          <path
            d="M30 14 C40 18, 44 28, 40 38 C36 46, 28 48, 22 44 C16 40, 14 32, 18 24 C22 16, 28 14, 30 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary"
          />
          {/* Center dot */}
          <circle cx="30" cy="30" r="4" className="fill-primary" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Study World
        </span>
        <span className="text-xl font-display font-bold text-foreground italic">
          Global Academy
        </span>
      </div>
    </div>
  );
};

export default Logo;
