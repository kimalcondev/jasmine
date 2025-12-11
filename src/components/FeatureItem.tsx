import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureItemProps {
  text: string;
  delay?: number;
  className?: string;
}

const FeatureItem = ({ text, delay = 0, className }: FeatureItemProps) => {
  return (
    <div
      className={cn(
        "flex items-start gap-3 animate-slide-up opacity-0",
        className
      )}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary flex items-center justify-center mt-0.5">
        <Check className="w-4 h-4 text-primary-foreground" strokeWidth={3} />
      </div>
      <span className="text-foreground/90 font-medium text-lg leading-relaxed">
        {text}
      </span>
    </div>
  );
};

export default FeatureItem;
