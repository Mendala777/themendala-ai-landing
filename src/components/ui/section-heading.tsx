type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description
}: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      <p className="mb-4 inline-flex rounded-full border border-black/10 bg-white/70 px-3 py-1 text-sm font-medium tracking-wide text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-200">
        {eyebrow}
      </p>
      <h2 className="fluid-h2 text-balance font-semibold">{title}</h2>
      {description ? (
        <p className="mt-5 fluid-body text-balance text-[color:var(--muted-foreground)]">
          {description}
        </p>
      ) : null}
    </header>
  );
}