import { useMemo, type CSSProperties } from "react";
import { Heart } from "lucide-react";
import { CHARACTER_IMAGES } from "@/constants/images";

export function ShootLoveCouple() {
  const shots = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        delay: i * 0.38,
        duration: 0.85 + (i % 2) * 0.08,
        size: 14 + (i % 2) * 3,
        y: 36 + (i % 3) * 5,
      })),
    [],
  );

  return (
    <div className="shoot-stage" aria-hidden="true">
      <img
        className="char-cutout shoot-love"
        src={CHARACTER_IMAGES.shootLoveGirl}
        alt=""
        draggable={false}
      />
      {shots.map((s) => (
        <Heart
          key={s.id}
          className="love-bullet"
          size={s.size}
          fill="#C62828"
          color="#C62828"
          style={
            {
              top: `${s.y}%`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
