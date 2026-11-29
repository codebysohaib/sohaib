const techStack = [
  'React',
  'Next.js',
  'Kotlin',
  'Jetpack Compose',
  'TypeScript',
  'Tailwind',
  'Firebase',
  'Node.js',
];

export default function Marquee() {
  return (
    <section className="marquee-section" aria-label="Technologies">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {techStack.map((item) => (
              <span key={`${dup}-${item}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
