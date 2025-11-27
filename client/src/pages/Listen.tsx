import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/Layout";
import { LumaCard } from "@/components/LumaCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StepHeader } from "@/components/StepHeader";
import { AudioPlayer } from "@/components/AudioPlayer";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { Headphones } from "lucide-react";

// Audio file path - this is where the "Why You Feel Safer Alone" audio is located
// The file is placed at: /audio/why-you-feel-safer-alone.mp3
const AUDIO_SRC = "/audio/why-you-feel-safer-alone.mp3";

// Minimum listening time in seconds before continue button is enabled
const MIN_LISTEN_TIME = 10;

export default function Listen() {
  const [, setLocation] = useLocation();
  const { setStep, setAudioListened } = useApp();
  const [listenedTime, setListenedTime] = useState(0);

  const canContinue = listenedTime >= MIN_LISTEN_TIME;

  const handleTimeUpdate = (currentTime: number) => {
    if (currentTime > listenedTime) {
      setListenedTime(currentTime);
    }
  };

  const handleContinue = () => {
    setAudioListened(true);
    setStep(5);
    setLocation("/checkin");
  };

  return (
    <Layout>
      <LumaCard>
        {/* Progress bar */}
        <ProgressBar currentStep={4} className="mb-6" />

        {/* Step header */}
        <StepHeader step={4} subtitle="Take a few minutes to listen." />

        {/* Title */}
        <h1 
          className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 text-center mb-4"
          data-testid="text-title"
        >
          Why You Feel Safer Alone
        </h1>

        {/* Description */}
        <p 
          className="text-slate-600 leading-relaxed text-center mb-6"
          data-testid="text-description"
        >
          This short audio walks you through why your nervous system sometimes trusts distance more than connection. 
          Put on your headphones and listen all the way.
        </p>

        {/* Headphones hint */}
        <div className="flex items-center justify-center gap-2 text-primary mb-6">
          <Headphones className="w-5 h-5" />
          <span className="text-sm font-medium">Best with headphones</span>
        </div>

        {/* Audio player */}
        <AudioPlayer
          src={AUDIO_SRC}
          title="Now Playing"
          onTimeUpdate={handleTimeUpdate}
        />

        {/* Progress hint */}
        {!canContinue && (
          <p 
            className="text-sm text-slate-400 text-center mt-4 animate-fade-in"
            data-testid="text-listen-hint"
          >
            Listen for at least {MIN_LISTEN_TIME} seconds to continue
          </p>
        )}

        {/* Continue button */}
        <Button
          type="button"
          onClick={handleContinue}
          disabled={!canContinue}
          className="w-full rounded-full py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] mt-6"
          data-testid="button-continue"
        >
          Continue
        </Button>
      </LumaCard>
    </Layout>
  );
}
