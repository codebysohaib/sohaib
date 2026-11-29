import Button from './Button';

interface ContactCTAProps {
  compact?: boolean;
  eyebrow?: string;
  heading?: string;
  description?: string;
  showSocials?: boolean;
}

export default function ContactCTA({
  compact = false,
  eyebrow = 'Let’s work together',
  heading = 'Got a project in mind?',
  description = 'I’m available for freelance work and full-time opportunities. Whether it’s a web project or a native Android app — let’s talk.',
  showSocials = true,
}: ContactCTAProps) {
  return (
    <section id={!compact ? 'contact' : undefined} className="contact-section">
      <div className={`contact-panel reveal ${compact ? 'contact-panel--compact' : ''}`.trim()}>
        <p className="contact-eyebrow">{eyebrow}</p>
        <h2 className="contact-heading">{heading}</h2>
        <p className="contact-copy">{description}</p>
        <div className="contact-actions">
          <Button
            href="mailto:codebysohaib@gmail.com"
            variant="ghost"
            className="contact-mail-btn"
          >
            codebysohaib@gmail.com
          </Button>
        </div>
        {showSocials && (
          <div className="contact-socials">
            <Button
              href="https://github.com/codebysohaib"
              external
              variant="ghost"
              className="contact-social-btn"
            >
              GitHub
            </Button>
            <Button
              href="https://www.linkedin.com/in/muhammadsohaibasif/"
              external
              variant="ghost"
              className="contact-social-btn"
            >
              LinkedIn
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
