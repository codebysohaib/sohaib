import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BrowserMockup from '@/components/BrowserMockup';
import Button from '@/components/Button';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="not-found-page">
        <div className="hero-orb hero-orb--violet" aria-hidden="true" />
        <div className="container not-found-inner">
          <div className="not-found-mockup">
            <BrowserMockup url="codebysohaib.dev/404" />
          </div>
          <p className="eyebrow">404 — Not Found</p>
          <h1 className="not-found-title">That page doesn’t exist</h1>
          <p className="not-found-desc">
            The route you’re looking for may have moved or never existed. Let’s get you back on track.
          </p>
          <div className="not-found-actions">
            <Button href="/" variant="primary">
              Back to home
            </Button>
            <Button href="/blog" variant="ghost">
              Browse blog
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
