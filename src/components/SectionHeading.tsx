type SectionHeadingProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

/** Uppercase display heading flanked by thin cyan rules, as in the reference. */
export function SectionHeading({ id, children, className }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={`rule-heading section-heading mx-auto max-w-3xl text-center text-xl text-ink sm:text-2xl lg:text-[1.75rem] ${
        className ?? ""
      }`}
    >
      <span className="px-1">{children}</span>
    </h2>
  );
}
