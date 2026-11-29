import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BrowserMockup from '@/components/BrowserMockup';
import Button from '@/components/Button';

export default function BlogPostNotFound() {
  return (
    <>
      <Navbar />
      <main className="not-found-page">
        <div className="hero-orb hero-orb--violet" aria-hidden="true" />
        <div className="container not-found-inner">
          <div className="not-found-mockup">
            <BrowserMockup url="codebysohaib.dev/blog/not-found" />
          </div>
          <p className="eyebrow">404 — Article Not Found</p>
          <h1 className="not-found-title">That post doesn’t exist</h1>
          <p className="not-found-desc">
            The article you’re looking for may have been moved or removed. Browse all published posts below.
          </p>
          <div className="not-found-actions">
            <Button href="/blog" variant="primary">
              Back to blog
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
