import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="section-block about-section">
      <div className="container about-grid">
        <div className="about-copy reveal">
          <p className="eyebrow">About me</p>
          <h2 className="section-heading-display">Code as craft, shipped with care</h2>
          <div className="about-paragraphs">
            <p>
              Hi, I’m <strong>Sohaib</strong>, a versatile developer passionate about building products that are used by real people every day. I care deeply about performance, accessibility, and the feeling a product gives you on first launch.
            </p>
            <p>
              I specialize in bridging the gap between elegant design and technical implementation, whether it’s crafting fluid web interfaces or building robust native Android applications.
            </p>
            <p>
              I’m currently taking on new opportunities and eager to contribute to projects that push the boundaries of what’s possible on the web and mobile.
            </p>
          </div>
        </div>

        <div className="about-media reveal stagger-2">
          <div className="about-blob-wrap">
            <div className="about-ring" aria-hidden="true" />
            <div className="about-blob">
              <Image
                src="/profile.jpeg"
                alt="Muhammad Sohaib Asif"
                fill
                sizes="(max-width: 768px) 280px, 380px"
                priority
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
