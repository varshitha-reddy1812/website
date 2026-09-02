import { CHARACTER_IMAGES } from "@/constants/images";

export function HuggingCouple() {
  return (
    <img
      className="char-cutout couple-hug"
      src={CHARACTER_IMAGES.coupleHug}
      alt=""
      draggable={false}
    />
  );
}
