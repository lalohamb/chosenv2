interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <p
          className="text-[0.65rem] font-medium tracking-[0.35em] uppercase mb-3"
          style={{
            fontFamily: "var(--font-montserrat)",
            background: "linear-gradient(90deg, #F5D58D, #C58A32)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className="text-3xl sm:text-4xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-4"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        {title}
      </h2>
      {/* Gold divider */}
      <div
        className={`h-[1px] w-14 ${center ? "mx-auto" : ""}`}
        style={{
          background: "linear-gradient(90deg, #C58A32, #F5D58D 50%, transparent)",
        }}
      />
      {subtitle && (
        <p
          className="mt-4 text-[0.9rem] leading-relaxed max-w-xl"
          style={{
            fontFamily: "var(--font-montserrat)",
            color: "rgba(217,202,184,0.85)",
            ...(center ? { marginLeft: "auto", marginRight: "auto" } : {}),
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
