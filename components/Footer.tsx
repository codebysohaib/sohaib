import Link from 'next/link';

interface FooterProps {
  hideAffiliation?: boolean;
}

export default function Footer({ hideAffiliation = false }: FooterProps = {}) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="footer-copy">© 2026 Sohaib — Built with care</p>
        <div className="footer-links">
          <Link href="/gradepoint-privacy-policy" className="footer-link">
            GradePoint Privacy Policy
          </Link>
        </div>
        {!hideAffiliation && (
          <p className="footer-dept">Department of CS &amp; IT, UON</p>
        )}
      </div>
    </footer>
  );
}
