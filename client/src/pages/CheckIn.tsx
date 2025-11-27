import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Layout } from "@/components/Layout";
import { LumaCard } from "@/components/LumaCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StepHeader } from "@/components/StepHeader";
import { ConfettiEffect } from "@/components/ConfettiEffect";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { moodOptions } from "@shared/schema";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import { Loader2 } from "lucide-react";

export default function CheckIn() {
  const [, setLocation] = useLocation();
  const { 
    moodBefore, 
    moodAfter, 
    setMoodAfter, 
    comparison, 
    setComparison, 
    eqScore, 
    resetState,
    quizResultId 
  } = useApp();
  const [showSummary, setShowSummary] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const canSubmit = moodAfter !== null && comparison !== null;

  // Mutation to update quiz results with post-listening mood
  const updateQuizMutation = useMutation({
    mutationFn: async (data: { moodAfter: number; comparison: string }) => {
      if (!quizResultId) {
        // If no quiz result ID, just proceed (for fallback if backend wasn't called)
        return null;
      }
      const response = await apiRequest("PATCH", `/api/quiz-results/${quizResultId}`, data);
      return response.json();
    },
    onSuccess: () => {
      setShowSummary(true);
    },
    onError: (error: Error) => {
      setApiError(error.message || "Failed to save check-in. Please try again.");
    },
  });

  const isLoading = updateQuizMutation.isPending;

  const handleMoodSelect = (value: number) => {
    setMoodAfter(value);
  };

  const handleComparisonSelect = (value: "better" | "same") => {
    setComparison(value);
  };

  const handleFinish = () => {
    setApiError(null);
    
    // Update quiz results with post-listening mood data
    updateQuizMutation.mutate({
      moodAfter: moodAfter!,
      comparison: comparison!,
    });
  };

  const handleStartAgain = () => {
    resetState();
    setLocation("/");
  };

  const getMoodLabel = (value: number | null) => {
    if (value === null) return "Not recorded";
    return moodOptions.find((o) => o.value === value)?.label || "Unknown";
  };

  const moodImproved = moodAfter !== null && moodBefore !== null && moodAfter > moodBefore;

  // Summary view after submission
  if (showSummary) {
    return (
      <Layout>
        <div className="relative">
          <ConfettiEffect />
          <LumaCard className="relative z-10">
            {/* Progress bar at 100% */}
            <ProgressBar currentStep={5} className="mb-6" />

            {/* Thank you message */}
            <div className="text-center animate-fade-in">
              <h1 
                className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 mb-6"
                data-testid="text-thank-you"
              >
                Thank you for checking in.
              </h1>

              {/* Mood summary */}
              <div className="bg-purple-50 rounded-2xl p-6 mb-6 text-left space-y-3">
                <p className="text-slate-700">
                  <span className="font-medium">Before listening:</span>{" "}
                  <span className="text-primary">{getMoodLabel(moodBefore)}</span>
                </p>
                <p className="text-slate-700">
                  <span className="font-medium">After listening:</span>{" "}
                  <span className="text-primary">{getMoodLabel(moodAfter)}</span>
                </p>
                <p className="text-slate-700">
                  <span className="font-medium">You reported:</span>{" "}
                  <span className="text-primary">
                    {comparison === "better" ? "I feel better" : "I feel the same"}
                  </span>
                </p>
              </div>

              {/* Encouraging message based on mood change */}
              <p 
                className="text-slate-600 leading-relaxed mb-6"
                data-testid="text-encouragement"
              >
                {moodImproved || comparison === "better"
                  ? "Small shifts matter. You just showed your nervous system a new option."
                  : "Even when mood does not change immediately, noticing it is the first step to change."}
              </p>

              {/* EQ Score */}
              <div 
                className="bg-gradient-to-br from-primary/10 to-purple-100 rounded-2xl p-6 mb-6"
                data-testid="score-container"
              >
                <p className="text-sm text-slate-500 mb-2">Your emotional intelligence check-in score today</p>
                <p className="text-4xl font-bold text-primary" data-testid="text-score">
                  {eqScore ?? 0}/100
                </p>
              </div>

              {/* Insight message */}
              <p className="text-sm text-slate-500 mb-8">
                Your emotional intelligence can grow with the right guidance.
              </p>

              {/* Start again button */}
              <Button
                type="button"
                variant="outline"
                onClick={handleStartAgain}
                className="rounded-full px-8 py-5"
                data-testid="button-start-again"
              >
                Start again
              </Button>
            </div>
          </LumaCard>
        </div>
      </Layout>
    );
  }

  // Main check-in form
  return (
    <Layout>
      <LumaCard>
        {/* Progress bar */}
        <ProgressBar currentStep={5} className="mb-6" />

        {/* Step header */}
        <StepHeader step={5} subtitle="Check in with yourself again." />

        {/* Title */}
        <h1 
          className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 text-center mb-4"
          data-testid="text-title"
        >
          How are you feeling now?
        </h1>

        {/* Description */}
        <p 
          className="text-slate-600 text-center mb-6"
          data-testid="text-description"
        >
          Use the scale below to rate your mood after listening.
        </p>

        {/* Likert scale label */}
        <p 
          className="text-sm font-medium text-slate-700 text-center mb-4"
          data-testid="text-likert-label"
        >
          On a scale from 1 to 5, how do you feel right now?
        </p>

        {/* Likert scale */}
        <div className="flex justify-center gap-2 md:gap-4 mb-8">
          {moodOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleMoodSelect(option.value)}
              className={cn(
                "flex flex-col items-center gap-1 p-2 md:p-3 rounded-xl transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                moodAfter === option.value
                  ? "bg-primary text-white shadow-lg scale-105"
                  : "bg-purple-50 text-slate-600 hover:bg-purple-100"
              )}
              data-testid={`button-likert-${option.value}`}
            >
              <span className="text-lg md:text-xl font-bold">{option.value}</span>
              <span className="text-[10px] md:text-xs leading-tight text-center">
                {option.label}
              </span>
            </button>
          ))}
        </div>

        {/* Comparison pills */}
        <p 
          className="text-sm font-medium text-slate-700 text-center mb-4"
          data-testid="text-comparison-label"
        >
          Compared to before, how do you feel?
        </p>

        <div className="flex justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={() => handleComparisonSelect("better")}
            className={cn(
              "px-6 py-3 rounded-full border-2 font-medium transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              comparison === "better"
                ? "bg-primary border-primary text-white shadow-lg"
                : "bg-white border-purple-200 text-slate-600 hover:border-primary/50"
            )}
            data-testid="button-feel-better"
          >
            I feel better
          </button>
          <button
            type="button"
            onClick={() => handleComparisonSelect("same")}
            className={cn(
              "px-6 py-3 rounded-full border-2 font-medium transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              comparison === "same"
                ? "bg-primary border-primary text-white shadow-lg"
                : "bg-white border-purple-200 text-slate-600 hover:border-primary/50"
            )}
            data-testid="button-feel-same"
          >
            I feel the same
          </button>
        </div>

        {/* API Error display */}
        {apiError && (
          <p className="text-sm text-red-500 text-center mb-4" data-testid="error-api">
            {apiError}
          </p>
        )}

        {/* Finish button */}
        <Button
          type="button"
          onClick={handleFinish}
          disabled={!canSubmit || isLoading}
          className="w-full rounded-full py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
          data-testid="button-finish"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Saving...
            </>
          ) : (
            "Finish check-in"
          )}
        </Button>
      </LumaCard>
    </Layout>
  );
}
