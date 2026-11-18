'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/blog';

export default function ArticleHeader({ post }: { post: BlogPost }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const shareTitle = encodeURIComponent(post.title);
  const shareUrl = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.href : `https://codebysohaib.dev/blog/${post.slug}`
  );

  return (
    <header className="article-header-wrapper">
      <div className="article-top-nav">
        <Link href="/blog" className="article-back-link">
          <i className="fas fa-arrow-left back-icon"></i>
          <span>Back to Articles</span>
        </Link>
      </div>

      <div className="article-meta-row">
        <span className="article-category-badge">
          <i className="fas fa-folder-open badge-icon"></i>
          {post.category}
        </span>
        <span className="meta-dot">•</span>
        <span className="meta-item">
          <i className="far fa-calendar-alt meta-icon"></i>
          {post.date}
        </span>
        <span className="meta-dot">•</span>
        <span className="meta-item">
          <i className="far fa-clock meta-icon"></i>
          {post.readTime}
        </span>
      </div>

      <h1 className="article-main-title">{post.title}</h1>

      <div className="article-author-card">
        <div className="author-left">
          <div className="author-avatar-wrapper">
            <Image
              src="/profile.jpeg"
              alt={post.author}
              width={42}
              height={42}
              className="author-avatar-img"
              unoptimized
            />
          </div>
          <div className="author-details">
            <div className="author-name-row">
              <span className="author-name">{post.author}</span>
              <span className="author-badge">Author</span>
            </div>
            <div className="author-role">Web &amp; Native Android Developer</div>
          </div>
        </div>

        <div className="author-actions">
          <button
            type="button"
            className={`share-btn copy-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopyLink}
            title="Copy article link"
          >
            <i className={`fas ${copied ? 'fa-check' : 'fa-link'}`}></i>
            <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
          </button>

          <a
            href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="share-btn twitter-btn"
            title="Share on X"
          >
            <i className="fab fa-x-twitter"></i>
          </a>

          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="share-btn linkedin-btn"
            title="Share on LinkedIn"
          >
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>
      </div>
    </header>
  );
}
