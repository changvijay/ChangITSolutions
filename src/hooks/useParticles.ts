import { useEffect, useState } from "react";

export interface Particle {
  size: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
}

// Generated once after mount so server and client markup match and
// re-renders (mouse move, scroll) don't reshuffle the particles.
export const useParticles = (count: number, minDuration: number, durationRange: number) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: count }, () => ({
        size: Math.random() * 4 + 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: minDuration + Math.random() * durationRange,
      }))
    );
  }, [count, minDuration, durationRange]);

  return particles;
};
