
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  centered = true,
}) {
  return (
    <div
      className={`mb-14 ${
        centered ? "text-center mx-auto" : "text-left"
      }`}
    >
      {eyebrow && (
        <p className="text-sm font-semibold tracking-[0.25em] uppercase text-violet-400 mb-4">
          {eyebrow}
        </p>
      )}

      <h2 className="section-heading mb-5">
        {title}{" "}
        {highlight && (
          <span className="gradient-text">{highlight}</span>
        )}
      </h2>

      {description && (
        <p className="section-subtitle mx-auto text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
