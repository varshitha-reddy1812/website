export type Stage = "envelope" | "letter" | "schedule" | "sent";
export type MissPhase = "ask" | "howmuch" | "cheer";

export type Star = {
  top: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
};

export type FloatingHeart = {
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
};
