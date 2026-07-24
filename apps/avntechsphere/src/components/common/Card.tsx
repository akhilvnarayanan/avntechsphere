import { cn } from "@/utils/helpers";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg backdrop-blur transition-all duration-300 hover:border-blue-500 hover:shadow-blue-500/20",
        className
      )}
    >
      {children}
    </div>
  );
}
