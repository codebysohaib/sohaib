import Link from 'next/link';

interface FooterProps {
  hideAffiliation?: boolean;
}

export default function Footer({ hideAffiliation = false }: FooterProps = {}) {
  return (
    <footer>
      <p>© 2026 Sohaib — Built with care</p>
      <div className="footer-links">
        <Link href="/gradepoint-privacy-policy" className="footer-link">
          GradePoint Privacy Policy
        </Link>
      </div>
      {!hideAffiliation && (
        <p style={{ color: 'rgba(107,122,153,0.5)' }}>
          Department Of CS &amp; IT. UON
        </p>
      )}
    </footer>
  );
}

