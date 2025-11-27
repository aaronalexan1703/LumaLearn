import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Layout } from "@/components/Layout";
import { LumaCard } from "@/components/LumaCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StepHeader } from "@/components/StepHeader";
import { MoodPill } from "@/components/MoodPill";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { quizQuestions, moodOptions } from "@shared/schema";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import { Loader2 } from "lucide-react";

export default function Quiz() {
  const [, setLocation] = useLocation();
  const { 
    addQuizAnswer, 
    quizAnswers, 
    setMoodBefore, 
    moodBefore, 
    setStep, 
    calculateEQScore,
    userId,
    setQuizResultId 
  } = useApp();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [apiError, setApiError] = useState<string | null>(null);

  const totalQuestions = quizQuestions.length;
  const isQuizComplete = quizAnswers.length === totalQuestions;
  const currentAnswer = quizAnswers.find((a) => a.questionIndex === currentQuestion);

  // Mutation to save quiz results to backend
  const saveQuizMutation = useMutation({
    mutationFn: async (data: { answers: string; score: number; moodBefore: number }) => {
      const response = await apiRequest("POST", "/api/quiz-results", {
        userId: userId,
        answers: data.answers,
        score: data.score,
        moodBefore: data.moodBefore,
      });
      return response.json();
    },
    onSuccess: (result) => {
      setQuizResultId(result.id);
      setStep(4);
      setLocation("/listen");
    },
    onError: (error: Error) => {
      setApiError(error.message || "Failed to save quiz results. Please try again.");
    },
  });

  const handleAnswerSelect = (answerIndex: number, value: number) => {
    addQuizAnswer({
      questionIndex: currentQuestion,
      answerIndex,
      value,
    });
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleMoodSelect = (value: number) => {
    setMoodBefore(value);
  };

  const handleContinue = () => {
    const score = calculateEQScore();
    setApiError(null);
    
    // Save quiz results to backend
    saveQuizMutation.mutate({
      answers: JSON.stringify(quizAnswers),
      score,
      moodBefore: moodBefore!,
    });
  };

  const canContinue = isQuizComplete && moodBefore !== null;
  const isLoading = saveQuizMutation.isPending;

  return (
    <Layout>
      <LumaCard>
        {/* Progress bar */}
        <ProgressBar currentStep={3} className="mb-6" />

        {/* Step header */}
        <StepHeader step={3} subtitle="Answer honestly. This is for your growth." />

        {/* Question progress indicator */}
        <div className="flex items-center justify-center mb-6">
          <div className="flex gap-1.5">
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  i === currentQuestion
                    ? "w-6 bg-primary"
                    : quizAnswers.find((a) => a.questionIndex === i)
                    ? "bg-primary/60"
                    : "bg-purple-200"
                )}
                data-testid={`question-dot-${i}`}
              />
            ))}
          </div>
        </div>

        <p 
          className="text-sm text-slate-500 text-center mb-4"
          data-testid="text-question-progress"
        >
          Question {currentQuestion + 1} of {totalQuestions}
        </p>

        {/* Question */}
        <div className="animate-fade-in" key={currentQuestion}>
          <h2 
            className="text-xl md:text-2xl font-semibold tracking-tight text-slate-900 text-center mb-6"
            data-testid="text-question"
          >
            {quizQuestions[currentQuestion].question}
          </h2>

          {/* Answer options */}
          <div className="space-y-3 mb-6">
            {quizQuestions[currentQuestion].answers.map((answer, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleAnswerSelect(index, answer.value)}
                className={cn(
                  "w-full p-4 rounded-xl border-2 text-left transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  currentAnswer?.answerIndex === index
                    ? "border-primary bg-primary/5 text-slate-900"
                    : "border-purple-100 hover:border-purple-200 hover:bg-purple-50/50 text-slate-700"
                )}
                data-testid={`button-answer-${index}`}
              >
                <span className="font-medium">{answer.text}</span>
              </button>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-3">
            {currentQuestion > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                className="flex-1 rounded-full py-5"
                data-testid="button-previous"
              >
                Previous
              </Button>
            )}
            {currentQuestion < totalQuestions - 1 && (
              <Button
                type="button"
                onClick={handleNext}
                disabled={!currentAnswer}
                className="flex-1 rounded-full py-5"
                data-testid="button-next"
              >
                Next
              </Button>
            )}
          </div>
        </div>

        {/* Show mood selector only when quiz is complete */}
        {isQuizComplete && (
          <div className="mt-8 pt-6 border-t border-purple-100 animate-fade-in">
            <h3 
              className="text-lg font-semibold text-slate-900 text-center mb-2"
              data-testid="text-mood-title"
            >
              Right now, what is your mood?
            </h3>
            <p className="text-sm text-slate-500 text-center mb-4">
              Select how you're feeling before the listening exercise.
            </p>

            {/* Mood pills */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {moodOptions.map((option) => (
                <MoodPill
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  isSelected={moodBefore === option.value}
                  onClick={() => handleMoodSelect(option.value)}
                />
              ))}
            </div>

            {/* API Error display */}
            {apiError && (
              <p className="text-sm text-red-500 text-center mb-4" data-testid="error-api">
                {apiError}
              </p>
            )}

            <Button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue || isLoading}
              className="w-full rounded-full py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
              data-testid="button-continue"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                "Continue to Listening"
              )}
            </Button>
          </div>
        )}
      </LumaCard>
    </Layout>
  );
}
