import { useEffect, useState } from "react";

type Star = { x: number; y: number; size: number; delay: number };

export function CosmicBackground() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const s: Star[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 3,
    }));
    setStars(s);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-[40rem] w-[40rem] rounded-full bg-aurora opacity-25 blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full opacity-20 blur-3xl animate-float-slow"
           style={{ background: "var(--gradient-aurora)", animationDelay: "-6s" }} />
      <div className="absolute -bottom-40 left-1/4 h-[32rem] w-[32rem] rounded-full opacity-15 blur-3xl animate-float-slow"
           style={{ background: "var(--gradient-aurora)", animationDelay: "-12s" }} />
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at center, transparent 40%, var(--color-background) 100%)",
      }} />
    </div>
  );
}
