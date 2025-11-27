import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  delay: number;
  color: string;
  size: number;
}

export function ConfettiEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Create subtle confetti particles
    const colors = [
      "rgba(124, 58, 237, 0.6)", // primary purple
      "rgba(167, 139, 250, 0.6)", // lighter purple
      "rgba(196, 181, 253, 0.5)", // very light purple
      "rgba(244, 231, 255, 0.7)", // lilac
      "rgba(237, 233, 254, 0.6)", // lavender
    ];

    const newParticles: Particle[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 6 + 4,
    }));

    setParticles(newParticles);
  }, []);

  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none"
      data-testid="confetti-effect"
    >
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-confetti"
          style={{
            left: `${particle.x}%`,
            bottom: "0",
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
      {/* Soft glow effect behind card */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
      >
        <div 
          className="w-[120%] h-[120%] rounded-full animate-glow-pulse"
          style={{
            background: "radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)",
          }}
        />
      </div>
    </div>
  );
}
