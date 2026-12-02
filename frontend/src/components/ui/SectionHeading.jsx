export default function SectionHeading({ id, eyebrow, title, onDark = false }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      {eyebrow && (
        <span
          className={`text-[13px] font-semibold uppercase tracking-[0.14em] ${onDark ? "text-band-accent" : "text-brand-dark"}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 id={id} className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}