import { BlogPost } from '@/lib/blog';
import SpotlightCard from './SpotlightCard';
import PostCover from './PostCover';
import TagChip from './TagChip';
import PostMeta from './PostMeta';
import Button from './Button';

export default function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <SpotlightCard as="article" className="featured-post reveal">
      <div className="featured-grid">
        <div className="featured-cover">
          <PostCover
            slug={post.slug}
            title={post.title}
            category={post.category}
            tags={post.tags}
            coverImage={post.coverImage}
            priority
          />
        </div>
        <div className="featured-body">
          <div className="featured-tags">
            <TagChip accent="violet">{post.category}</TagChip>
            {post.tags?.slice(0, 2).map((tag) => (
              <TagChip key={tag}>{tag}</TagChip>
            ))}
          </div>
          <h2 className="featured-title">{post.title}</h2>
          <p className="featured-excerpt">{post.description}</p>
          <div className="featured-bottom">
            <PostMeta
              date={post.date}
              readTime={post.readTime}
              updatedDate={post.updatedDate}
            />
            <Button href={`/blog/${post.slug}`} variant="ghost">
              Read article
            </Button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
