/**
 * EDITABLE PLACEHOLDER — replace with real, verifiable figures only.
 * Set `isPlaceholder: false` on an item once it has a real value.
 * Remove the <StatsPlaceholder /> usage entirely if you prefer not to show stats.
 */
const STATS = [
  { value: "—", label: "Add a real figure (e.g. scholars guided)", isPlaceholder: true },
  { value: "—", label: "Add a real figure (e.g. disciplines supported)", isPlaceholder: true },
  { value: "—", label: "Add a real figure (e.g. years of service)", isPlaceholder: true },
];

export function StatsPlaceholder() {
  const hasPlaceholders = STATS.some((s) => s.isPlaceholder);
  return (
    <div className="reveal mt-14 rounded-2xl border border-dashed border-primary/40 bg-accent p-6 sm:p-8">
      {hasPlaceholders && (
        <p className="text-center text-xs font-semibold tracking-[0.18em] text-magenta uppercase">
          Placeholder — figures to be added
        </p>
      )}
      <dl className="mt-5 grid gap-6 text-center sm:grid-cols-3">
        {STATS.map((s, i) => (
          <div key={i}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-serif text-4xl font-semibold text-heading">{s.value}</dd>
            <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
