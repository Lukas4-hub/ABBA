interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionTitleProps) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignClass} max-w-2xl`}>
      {eyebrow && (
        <span
          className={`font-mono text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-sand-300" : "text-copper-500"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-[2.75rem] ${
          light ? "text-white" : "text-graphite-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base leading-relaxed md:text-lg ${
            light ? "text-graphite-200" : "text-graphite-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
