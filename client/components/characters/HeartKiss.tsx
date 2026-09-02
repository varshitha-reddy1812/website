import type { CSSProperties } from "react";

export function HeartKiss({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      width="28"
      height="28"
      aria-hidden="true"
    >
      <path
        d="M12 21 C12 21 3 14.5 3 8.5 C3 5.5 5.2 3.5 7.8 3.5 C9.6 3.5 11.1 4.4 12 5.6 C12.9 4.4 14.4 3.5 16.2 3.5 C18.8 3.5 21 5.5 21 8.5 C21 14.5 12 21 12 21 Z"
        fill="#E53935"
      />
    </svg>
  );
}
