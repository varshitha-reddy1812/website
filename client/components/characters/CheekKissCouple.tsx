import { useMemo, type CSSProperties } from "react";
import { Heart } from "lucide-react";
import { CHARACTER_IMAGES } from "@/constants/images";

export function CheekKissCouple() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: 18 + (i % 5) * 14,
        delay: (i % 5) * 0.2,
        duration: 1.5 + (i % 3) * 0.2,
        size: 11 + (i % 3) * 4,
        drift: (i % 2 === 0 ? -1 : 1) * (12 + (i % 3) * 10),
      })),
    [],
  );

  return (
    <div className="cheek-kiss-stage" aria-hidden="true">
      <img
        className="char-cutout cheek-kiss"
        src={CHARACTER_IMAGES.cheekKissCouple}
        alt=""
        draggable={false}
      />
      {sparkles.map((s) => (
        <Heart
          key={s.id}
          className="cheek-heart"
          size={s.size}
          fill={s.id % 2 === 0 ? "#FF8FAB" : "#F5C77E"}
          color={s.id % 2 === 0 ? "#FF8FAB" : "#F5C77E"}
          style={
            {
              left: `${s.left}%`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              "--cheek-drift": `${s.drift}px`,
            } as CSSProperties
          }
        />
      ))}
      <span className="mwah-label mw1">mwah</span>
      <span className="mwah-label mw2">xoxo</span>
    </div>
  );
}
