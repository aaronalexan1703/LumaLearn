import { cn } from "@/lib/utils";

interface MoodPillProps {
  label: string;
  value: number;
  isSelected: boolean;
  onClick: () => void;
}

export function MoodPill({ label, value, isSelected, onClick }: MoodPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center px-3 py-2 md:px-4 md:py-3 rounded-full",
        "border-2 transition-all duration-200 min-w-[70px] md:min-w-[80px]",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
        isSelected
          ? "bg-primary border-primary text-white shadow-lg scale-105"
          : "bg-white border-purple-200 text-slate-600 hover:border-primary/50 hover:bg-purple-50"
      )}
      data-testid={`button-mood-${value}`}
    >
      <span className="text-xs md:text-sm font-medium leading-tight text-center">
        {label}
      </span>
    </button>
  );
}
