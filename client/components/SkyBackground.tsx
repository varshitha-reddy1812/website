import type { CSSProperties } from "react";
import { Heart } from "lucide-react";
import { useHearts } from "@/hooks/useHearts";
import { useStars } from "@/hooks/useStars";

export function SkyBackground() {
  const stars = useStars(50);
  const hearts = useHearts(14);

  return (
    <div className="sky">
      {stars.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
      <div className="moon" />
      {hearts.map((h, i) => (
        <Heart
          key={i}
          className="floating-heart"
          size={h.size}
          fill="currentColor"
          style={
            {
              left: `${h.left}%`,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
              "--drift": `${h.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
