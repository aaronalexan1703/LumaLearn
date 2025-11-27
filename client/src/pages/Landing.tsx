import { useLocation } from "wouter";
import { Layout } from "@/components/Layout";
import { LumaCard } from "@/components/LumaCard";
import { ProgressBar } from "@/components/ProgressBar";
import { Button } from "@/components/ui/button";
import { Shield, Heart, Brain } from "lucide-react";

export default function Landing() {
  const [, setLocation] = useLocation();

  const handleStart = () => {
    setLocation("/signup");
  };

  return (
    <Layout showLargeLogo>
      <LumaCard>
        {/* Progress bar */}
        <ProgressBar currentStep={1} className="mb-6" />

        {/* Eyebrow text */}
        <p 
          className="text-sm font-medium text-primary text-center mb-3"
          data-testid="text-eyebrow"
        >
          LumaLearn check-in
        </p>

        {/* Main headline */}
        <h1 
          className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 text-center leading-tight mb-4"
          data-testid="text-headline"
        >
          Let's find out how emotionally intelligent you are.
        </h1>

        {/* Subtext */}
        <p 
          className="text-slate-600 leading-relaxed text-center mb-8"
          data-testid="text-subtext"
        >
          Take a quick 7-question check-in. It is anonymous and takes under 3 minutes.
        </p>

        {/* Primary CTA button */}
        <Button
          onClick={handleStart}
          className="w-full rounded-full py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
          data-testid="button-start"
        >
          Take the free test
        </Button>
      </LumaCard>

      {/* Feature bullets below the card */}
      <div className="mt-8 space-y-4 px-2 animate-fade-in" style={{ animationDelay: "0.3s" }}>
        <FeatureBullet
          icon={<Shield className="w-5 h-5" />}
          text="No signup needed until results."
        />
        <FeatureBullet
          icon={<Heart className="w-5 h-5" />}
          text="Designed by mental health educators."
        />
        <FeatureBullet
          icon={<Brain className="w-5 h-5" />}
          text="Built to help you understand your emotional patterns."
        />
      </div>
    </Layout>
  );
}

function FeatureBullet({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div 
      className="flex items-center gap-3 text-slate-600"
      data-testid="feature-bullet"
    >
      <div className="text-primary/70">
        {icon}
      </div>
      <span className="text-sm">{text}</span>
    </div>
  );
}
