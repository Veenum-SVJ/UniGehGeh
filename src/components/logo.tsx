import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 20"
      width="140"
      height="30"
      {...props}
    >
      <text
        x="0"
        y="15"
        fontFamily="Poppins, sans-serif"
        fontSize="16"
        fontWeight="bold"
        fill="hsl(var(--primary))"
      >
        Uni
      </text>
      <text
        x="30"
        y="15"
        fontFamily="Inter, sans-serif"
        fontSize="16"
        fontWeight="normal"
        fill="hsl(var(--foreground))"
      >
        GehGeh
      </text>
    </svg>
  );
}
