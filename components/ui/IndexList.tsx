import { cn } from "@/lib/utils";

interface IndexListProps {
  className?: string;
  items: string[];
}

/**
 * The numbered/ruled index pattern: bold numeral left, hairline rule
 * stretching across, label right-aligned. Used for every enumerable
 * list on the site instead of cards or pills.
 */
export default function IndexList({ items, className }: IndexListProps) {
  return (
    <ol className={cn("flex flex-col", className)}>
      {items.map((item, index) => (
        <li
          className="flex items-baseline gap-4 border-current/15 border-b py-3"
          key={item}
        >
          <span className="w-7 shrink-0 font-mono font-semibold text-sm tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1" />
          <span className="text-right text-sm leading-snug sm:text-base">
            {item}
          </span>
        </li>
      ))}
    </ol>
  );
}
