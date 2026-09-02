import { CHARACTER_IMAGES } from "@/constants/images";

export function CryBabyGirl() {
  return (
    <div className="cry-stage" aria-hidden="true">
      <img
        className="char-cutout cry-girl"
        src={CHARACTER_IMAGES.cryBabyGirl}
        alt=""
        draggable={false}
      />
      <span className="tear t1" />
      <span className="tear t2" />
      <span className="tear t3" />
    </div>
  );
}
