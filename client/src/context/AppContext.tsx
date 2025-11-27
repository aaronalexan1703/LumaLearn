import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { AppState, QuizAnswer } from "@shared/schema";

interface ExtendedAppState extends AppState {
  quizResultId: string | null;
  userId: string | null;
}

interface AppContextType extends ExtendedAppState {
  setStep: (step: number) => void;
  setUser: (user: { name: string; email: string } | null) => void;
  setUserId: (userId: string | null) => void;
  addQuizAnswer: (answer: QuizAnswer) => void;
  setMoodBefore: (mood: number) => void;
  setMoodAfter: (mood: number) => void;
  setComparison: (comparison: "better" | "same") => void;
  calculateEQScore: () => number;
  setAudioListened: (listened: boolean) => void;
  setQuizResultId: (id: string | null) => void;
  resetState: () => void;
}

const initialState: ExtendedAppState = {
  currentStep: 1,
  user: null,
  userId: null,
  quizAnswers: [],
  moodBefore: null,
  moodAfter: null,
  comparison: null,
  eqScore: null,
  audioListened: false,
  quizResultId: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ExtendedAppState>(initialState);

  const setStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, currentStep: step }));
  }, []);

  const setUser = useCallback((user: { name: string; email: string } | null) => {
    setState((prev) => ({ ...prev, user }));
  }, []);

  const addQuizAnswer = useCallback((answer: QuizAnswer) => {
    setState((prev) => {
      // Replace answer if already exists for this question
      const existingIndex = prev.quizAnswers.findIndex(
        (a) => a.questionIndex === answer.questionIndex
      );
      if (existingIndex >= 0) {
        const newAnswers = [...prev.quizAnswers];
        newAnswers[existingIndex] = answer;
        return { ...prev, quizAnswers: newAnswers };
      }
      return { ...prev, quizAnswers: [...prev.quizAnswers, answer] };
    });
  }, []);

  const setMoodBefore = useCallback((mood: number) => {
    setState((prev) => ({ ...prev, moodBefore: mood }));
  }, []);

  const setMoodAfter = useCallback((mood: number) => {
    setState((prev) => ({ ...prev, moodAfter: mood }));
  }, []);

  const setComparison = useCallback((comparison: "better" | "same") => {
    setState((prev) => ({ ...prev, comparison }));
  }, []);

  const calculateEQScore = useCallback(() => {
    // Calculate average of all quiz answers (each 1-5), then scale to 0-100
    if (state.quizAnswers.length === 0) return 0;
    const sum = state.quizAnswers.reduce((acc, answer) => acc + answer.value, 0);
    const average = sum / state.quizAnswers.length;
    // Scale: 1 -> 20, 5 -> 100 (average * 20)
    const score = Math.round(average * 20);
    setState((prev) => ({ ...prev, eqScore: score }));
    return score;
  }, [state.quizAnswers]);

  const setAudioListened = useCallback((listened: boolean) => {
    setState((prev) => ({ ...prev, audioListened: listened }));
  }, []);

  const setUserId = useCallback((userId: string | null) => {
    setState((prev) => ({ ...prev, userId }));
  }, []);

  const setQuizResultId = useCallback((quizResultId: string | null) => {
    setState((prev) => ({ ...prev, quizResultId }));
  }, []);

  const resetState = useCallback(() => {
    setState(initialState);
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        setStep,
        setUser,
        setUserId,
        addQuizAnswer,
        setMoodBefore,
        setMoodAfter,
        setComparison,
        calculateEQScore,
        setAudioListened,
        setQuizResultId,
        resetState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
