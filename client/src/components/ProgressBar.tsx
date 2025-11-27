import { cn } from "@/lib/utils";

interface ProgressBarProps {
  currentStep: number;
  totalSteps?: number;
  className?: string;
}

export function ProgressBar({ currentStep, totalSteps = 5, className }: ProgressBarProps) {
  // Calculate percentage: Step 1 = 10%, Step 2 = 25%, Step 3 = 50%, Step 4 = 75%, Step 5 = 100%
  const percentages: Record<number, number> = {
    1: 10,
    2: 25,
    3: 50,
    4: 75,
    5: 100,
  };
  
  const percentage = percentages[currentStep] || 0;

  return (
    <div 
      className={cn("w-full", className)} 
      data-testid="progress-bar-container"
    >
      <div className="w-full h-1.5 bg-purple-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
          data-testid="progress-bar-fill"
        />
      </div>
    </div>
  );
}
