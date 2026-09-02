import { useMemo, type CSSProperties } from "react";
import { CHARACTER_IMAGES } from "@/constants/images";
import { HeartKiss } from "./HeartKiss";

export function KissingCheerGirl() {
  const kisses = useMemo(
    () =>
      [
        { id: 0, delay: 0, duration: 1.45, driftX: -6, driftY: -4 },
        { id: 1, delay: 0.32, duration: 1.5, driftX: 8, driftY: -2 },
        { id: 2, delay: 0.64, duration: 1.4, driftX: -3, driftY: 5 },
        { id: 3, delay: 0.96, duration: 1.55, driftX: 5, driftY: -6 },
        { id: 4, delay: 1.28, duration: 1.48, driftX: -10, driftY: 3 },
        { id: 5, delay: 1.6, duration: 1.52, driftX: 2, driftY: -3 },
      ] as const,
    [],
  );

  return (
    <div className="kiss-stage" aria-hidden="true">
      <div className="kiss-girl-wrap">
        <img
          className="char-cutout flying-kiss-girl"
          src={CHARACTER_IMAGES.cheerBabyGirl}
          alt=""
          draggable={false}
        />
        <div className="blow-origin" />
        <div className="blow-spark spark-1" />
        <div className="blow-spark spark-2" />
      </div>
      {kisses.map((k) => (
        <HeartKiss
          key={k.id}
          className="flying-kiss"
          style={
            {
              animationDelay: `${k.delay}s`,
              animationDuration: `${k.duration}s`,
              "--kiss-drift-x": `${k.driftX}px`,
              "--kiss-drift-y": `${k.driftY}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
