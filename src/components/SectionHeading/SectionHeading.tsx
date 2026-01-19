interface SectionHeadingProps {
  subtitle?: string;
  title?: string;
}

export default function SectionHeading({
  subtitle,
  title,
}: SectionHeadingProps) {
  return (
    <div className="section-title">
      {subtitle && <h6>{subtitle}</h6>}
      {title && <h2>{title}</h2>}
    </div>
  );
}
