import { cn } from "@/lib/utils";

/**
 * Hand-drawn star doodle — part of the red "marker annotation" motif
 * alongside the interstitial arrow. Slightly asymmetric on purpose.
 */
export default function HandStar({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("text-mark", className)}
      fill="none"
      viewBox="0 0 48 48"
    >
      <path
        d="M24 5.5 C 25.5 12.5, 26.5 15.5, 28.5 18.5 C 33 19, 37.5 19.5, 42.5 20.5 C 38.5 24, 35.5 26.5, 32 29.5 C 33 34.5, 34 38.5, 35 43 C 30.5 40.5, 27.5 38.5, 24 36.5 C 20 39, 16.5 41, 12 43.5 C 13.5 38.5, 14.5 34.5, 15.5 30 C 12 27, 9 24.5, 5.5 21 C 10.5 20.5, 14.5 20, 19 19 C 21 15, 22.5 10.5, 24 5.5 Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}
