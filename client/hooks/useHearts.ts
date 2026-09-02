import { useMemo } from "react";
import type { FloatingHeart } from "@/types";

export function useHearts(count: number): FloatingHeart[] {
  return useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: Math.random() * 6 + 8,
        size: Math.random() * 14 + 10,
        drift: (Math.random() - 0.5) * 80,
      })),
    [count],
  );
}
