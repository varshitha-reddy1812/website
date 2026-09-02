import { CheekKissCouple } from "./CheekKissCouple";

export function HappyDance() {
  return (
    <div className="dance-stage" aria-hidden="true">
      <CheekKissCouple />
      <span className="dance-word dw1">yay!</span>
      <span className="dance-word dw2">mwah~</span>
      <span className="dance-word dw3">it's a date!!</span>
    </div>
  );
}
