import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "center", tone = "light", id }: Props) {
  const center = align === "center";
  return (
    <div className={cn("reveal max-w-2xl", center && "mx-auto text-center")}>
      <p className={cn("eyebrow", tone === "dark" && "text-ink-muted")}>{eyebrow}</p>
      <h2
        id={id}
        className={cn(
          "mt-3 text-3xl leading-tight font-semibold sm:text-4xl",
          tone === "dark" ? "text-primary-foreground" : "text-heading",
        )}
      >
        {title}
      </h2>
      <span className={cn("accent-rule mt-5", center && "mx-auto")} />
      {intro && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
