import Link from 'next/link';
import { BlogPost } from '@/lib/blog';
import SpotlightCard from './SpotlightCard';
import PostCover from './PostCover';
import TagChip from './TagChip';
import PostMeta from './PostMeta';

export default function BlogCard({ post }: { post: BlogPost }) {
  const displayTags = post.tags && post.tags.length > 0 ? post.tags : [post.category];

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="blog-card-link"
      aria-label={`Read article: ${post.title}`}
    >
      <SpotlightCard as="article" className="blog-card-item">
        <div className="blog-card-cover">
          <PostCover
            slug={post.slug}
            title={post.title}
            category={post.category}
            tags={post.tags}
            coverImage={post.coverImage}
          />
        </div>
        <div className="blog-card-body">
          <div className="blog-card-tags">
            <TagChip accent="peach">{post.category}</TagChip>
            {displayTags
              .filter((t) => t !== post.category)
              .slice(0, 2)
              .map((tag) => (
                <TagChip key={tag}>{tag}</TagChip>
              ))}
          </div>
          <h3 className="blog-card-title">{post.title}</h3>
          <p className="blog-card-excerpt">{post.description}</p>
          <div className="blog-card-footer">
            <PostMeta date={post.date} readTime={post.readTime} />
            <span className="blog-card-arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
