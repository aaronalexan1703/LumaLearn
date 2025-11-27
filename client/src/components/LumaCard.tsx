import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LumaCardProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
}

export function LumaCard({ children, className, animate = true }: LumaCardProps) {
  return (
    <div 
      className={cn(
        "bg-white rounded-3xl shadow-xl p-6 md:p-8 w-full",
        "transition-all duration-300",
        animate && "animate-fade-in-up",
        className
      )}
      style={{
        boxShadow: "0 25px 50px -12px rgba(124, 58, 237, 0.15), 0 12px 24px -8px rgba(124, 58, 237, 0.1)",
      }}
      data-testid="card-container"
    >
      {children}
    </div>
  );
}
