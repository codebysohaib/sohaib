'use client';

import { useMemo, useState } from 'react';
import { blogPosts } from '@/lib/blog';
import BlogHero from '@/components/BlogHero';
import FeaturedPost from '@/components/FeaturedPost';
import CategoryFilter from '@/components/CategoryFilter';
import BlogCard from '@/components/BlogCard';
import BrowserMockup from '@/components/BrowserMockup';
import Button from '@/components/Button';
import ContactCTA from '@/components/ContactCTA';

const PAGE_SIZE = 12;

export default function BlogClientPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filterOptions = useMemo(() => {
    const set = new Set<string>(['All']);
    blogPosts.forEach((post) => {
      set.add(post.category);
      post.tags?.forEach((t) => set.add(t));
    });
    return Array.from(set);
  }, []);

  const featuredPost = useMemo(
    () => blogPosts.find((p) => p.featured) || blogPosts[0],
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesFilter =
        activeFilter === 'All' ||
        post.category === activeFilter ||
        Boolean(post.tags?.includes(activeFilter));

      if (!matchesFilter) return false;

      if (!q) return true;
      const inTitle = post.title.toLowerCase().includes(q);
      const inDesc = post.description.toLowerCase().includes(q);
      const inTags = (post.tags || []).some((t) => t.toLowerCase().includes(q));
      const inCat = post.category.toLowerCase().includes(q);
      return inTitle || inDesc || inTags || inCat;
    });
  }, [searchQuery, activeFilter]);

  const showFeatured =
    Boolean(featuredPost) &&
    filteredPosts.some((p) => p.slug === featuredPost.slug);

  const gridPosts = useMemo(() => {
    const base = showFeatured
      ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
      : filteredPosts;
    return base.slice(0, visibleCount);
  }, [filteredPosts, showFeatured, featuredPost, visibleCount]);

  const totalRemaining = showFeatured
    ? filteredPosts.length - 1
    : filteredPosts.length;

  const hasMore = totalRemaining > visibleCount;

  const clearFilters = () => {
    setSearchQuery('');
    setActiveFilter('All');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <BlogHero />

      <div className="blog-toolbar-sticky">
        <div className="container blog-toolbar-inner">
          <div className="blog-search-wrap">
            <svg
              className="blog-search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, or tags…"
              className="blog-search-input"
              aria-label="Search blog posts"
            />
          </div>

          <CategoryFilter
            categories={filterOptions}
            activeCategory={activeFilter}
            onSelectCategory={setActiveFilter}
          />
        </div>
      </div>

      <section className="blog-main-section">
        <div className="container">
          {filteredPosts.length === 0 ? (
            <div className="blog-empty-card">
              <div className="blog-empty-mockup">
                <BrowserMockup url="codebysohaib.dev/blog?q=empty" />
              </div>
              <h2 className="blog-empty-title">No posts match that search</h2>
              <p className="blog-empty-desc">
                Try another keyword or clear the active filter to browse all articles.
              </p>
              <Button variant="ghost" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              {showFeatured && featuredPost && (
                <div className="blog-featured-wrap">
                  <FeaturedPost post={featuredPost} />
                </div>
              )}

              {gridPosts.length > 0 && (
                <div className="blog-grid">
                  {gridPosts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </div>
              )}

              {hasMore && (
                <div className="blog-load-more">
                  <Button
                    variant="ghost"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load more
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ContactCTA
        compact
        eyebrow="Suggestions"
        heading="Have a topic you want me to cover?"
        description="Have a topic you want me to cover? Send me a message."
        showSocials={false}
      />
    </>
  );
}
