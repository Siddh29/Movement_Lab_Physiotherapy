interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionTitle({ title, subtitle, align = "center" }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{title}</h2>
      {subtitle && (
        <p className="text-gray-600 max-w-2xl text-lg mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`h-1.5 w-20 bg-secondary rounded-full mt-6 ${align === "center" ? "mx-auto" : ""}`}></div>
    </div>
  );
}
