import { BlogPost } from '@/lib/blog';
import BlogCard from './BlogCard';

interface RelatedPostsProps {
  currentSlug: string;
  currentTags?: string[];
  posts: BlogPost[];
}

export default function RelatedPosts({
  currentSlug,
  currentTags = [],
  posts,
}: RelatedPostsProps) {
  const candidates = posts.filter((p) => p.slug !== currentSlug);
  if (candidates.length === 0) return null;

  const scored = candidates
    .map((p) => {
      const shared = (p.tags || []).filter((t) => currentTags.includes(t)).length;
      return { post: p, shared };
    })
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map((entry) => entry.post);

  return (
    <section className="related-posts-section" aria-label="Keep reading">
      <div className="section-head">
        <p className="eyebrow">Keep reading</p>
        <h2 className="related-heading">More from the blog</h2>
      </div>
      <div className="blog-grid">
        {scored.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
