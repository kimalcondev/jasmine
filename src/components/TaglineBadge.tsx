import { cn } from "@/lib/utils";

interface TaglineBadgeProps {
  text: string;
  className?: string;
}

const TaglineBadge = ({ text, className }: TaglineBadgeProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center px-6 py-2.5 rounded-lg bg-foreground text-background font-semibold text-lg shadow-lg animate-scale-in",
        className
      )}
      style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
    >
      <span className="mr-2">◆</span>
      {text}
      <span className="ml-2">◆</span>
    </div>
  );
};

export default TaglineBadge;
