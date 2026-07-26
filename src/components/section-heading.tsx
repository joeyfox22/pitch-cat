type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  inverted?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <header className={`section-heading ${inverted ? "section-heading--inverted" : ""}`}>
      <div className="section-heading__eyebrow">
        <span aria-hidden="true" />
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </header>
  );
}

