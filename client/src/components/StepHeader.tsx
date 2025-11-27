interface StepHeaderProps {
  step: number;
  totalSteps?: number;
  subtitle: string;
}

export function StepHeader({ step, totalSteps = 5, subtitle }: StepHeaderProps) {
  return (
    <div className="text-center mb-6" data-testid="step-header">
      <p 
        className="text-sm font-medium text-primary mb-1"
        data-testid="text-step-indicator"
      >
        Step {step} of {totalSteps}
      </p>
      <p 
        className="text-sm text-slate-500"
        data-testid="text-step-subtitle"
      >
        {subtitle}
      </p>
    </div>
  );
}
