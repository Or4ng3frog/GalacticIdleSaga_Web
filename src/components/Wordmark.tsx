import { BrandMark } from "./BrandMark";

type WordmarkProps = {
  className?: string;
};

/** Brand mark + wordmark lockup used in the header and footer. */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <span className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <BrandMark className="h-[26px] w-[26px] shrink-0" />
      <span className="whitespace-nowrap font-display text-[0.8rem] font-bold tracking-[0.18em] text-ink sm:text-[0.95rem] sm:tracking-[0.32em]">
        GALACTIC IDLE SAGA
      </span>
    </span>
  );
}
