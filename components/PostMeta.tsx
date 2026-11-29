interface PostMetaProps {
  date: string;
  readTime: string;
  updatedDate?: string;
  className?: string;
}

export default function PostMeta({
  date,
  readTime,
  updatedDate,
  className = '',
}: PostMetaProps) {
  return (
    <div className={`post-meta ${className}`.trim()}>
      <span>{date}</span>
      <span className="post-meta-dot" aria-hidden="true">·</span>
      <span>{readTime}</span>
      {updatedDate && (
        <>
          <span className="post-meta-dot" aria-hidden="true">·</span>
          <span>Updated {updatedDate}</span>
        </>
      )}
    </div>
  );
}
