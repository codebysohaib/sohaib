import Image from 'next/image';
import BrowserMockup from './BrowserMockup';
import PhoneMockup from './PhoneMockup';
import CodeCardMockup from './CodeCardMockup';

interface PostCoverProps {
  slug: string;
  title: string;
  category?: string;
  tags?: string[];
  coverImage?: string;
  priority?: boolean;
  className?: string;
}

function hashSlug(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export default function PostCover({
  slug,
  title,
  category = '',
  tags = [],
  coverImage,
  priority = false,
  className = '',
}: PostCoverProps) {
  const hash = hashSlug(slug);
  const angle = 115 + (hash % 130);
  const peachLeads = hash % 2 === 1;

  const gradientStyle = {
    background: peachLeads
      ? `linear-gradient(${angle}deg, rgba(255,178,138,0.28) 0%, rgba(139,123,255,0.22) 60%, rgba(15,16,36,0.9) 100%)`
      : `linear-gradient(${angle}deg, rgba(139,123,255,0.32) 0%, rgba(255,178,138,0.18) 60%, rgba(15,16,36,0.9) 100%)`,
  };

  if (coverImage) {
    return (
      <div className={`post-cover-shot ${className}`.trim()} style={gradientStyle}>
        <Image
          src={coverImage}
          alt={title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 900px"
          style={{ objectFit: 'cover' }}
        />
      </div>
    );
  }

  const combined = `${slug} ${category} ${tags.join(' ')}`.toLowerCase();
  const isAndroid = /android|kotlin|compose|mobile|gradepoint|learnspace/.test(combined);
  const isWeb = /web|next|react|css|tailwind|html|browser|docs/.test(combined);

  return (
    <div className={`post-cover-shot ${className}`.trim()} style={gradientStyle} aria-hidden="true">
      <div className="post-cover-mockup-wrap">
        {isAndroid ? (
          <PhoneMockup className="cover-phone-scale" />
        ) : isWeb ? (
          <BrowserMockup url={`codebysohaib.dev/blog/${slug.slice(0, 18)}`} className="cover-browser-scale" />
        ) : (
          <CodeCardMockup filename={`${slug.slice(0, 22)}.ts`} className="cover-code-scale" />
        )}
      </div>
    </div>
  );
}
