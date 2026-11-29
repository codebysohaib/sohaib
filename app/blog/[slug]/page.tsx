import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CodeBlock from '@/components/CodeBlock';
import InteractiveTerminal from '@/components/InteractiveTerminal';
import TableOfContents, { TOCItem } from '@/components/TableOfContents';
import ShareBar from '@/components/ShareBar';
import PostCover from '@/components/PostCover';
import ParallaxCover from '@/components/ParallaxCover';
import TagChip from '@/components/TagChip';
import Callout from '@/components/Callout';
import SpotlightCard from '@/components/SpotlightCard';
import RelatedPosts from '@/components/RelatedPosts';
import ContactCTA from '@/components/ContactCTA';
import Button from '@/components/Button';
import { blogPosts } from '@/lib/blog';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Article Not Found',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codebysohaib.dev';
  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const ogImage = post.coverImage
    ? post.coverImage.startsWith('http')
      ? post.coverImage
      : `${siteUrl}${post.coverImage}`
    : `${siteUrl}/profile.jpeg`;

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author, url: siteUrl }],
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      title: `${post.title} | CodeBySohaib`,
      description: post.description,
      url: articleUrl,
      type: 'article',
      siteName: 'CodeBySohaib',
      authors: [post.author],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | CodeBySohaib`,
      description: post.description,
      creator: '@codebysohaib',
      images: [ogImage],
    },
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const postIndex = blogPosts.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? blogPosts[postIndex] : undefined;

  if (!post) {
    notFound();
  }

  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codebysohaib.dev';
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: post.coverImage ? `${siteUrl}${post.coverImage}` : `${siteUrl}/profile.jpeg`,
    author: {
      '@type': 'Person',
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Person',
      name: 'Muhammad Sohaib Asif',
      url: siteUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
    ],
  };

  const isCBS = post.slug === 'introducing-cbs-devtools';

  const tocItems: TOCItem[] = isCBS
    ? [
        { id: 'overview', title: 'Overview & Motivation', level: 2 },
        { id: 'why-cbs', title: 'Why I Built CBS DevTools', level: 2 },
        { id: 'interactive-dx', title: 'Interactive Terminal DX', level: 2 },
        { id: 'features', title: 'Comprehensive Feature Toolkit', level: 2 },
        { id: 'commands', title: 'Direct Subcommands & Examples', level: 2 },
        { id: 'tech-stack', title: 'Under the Hood: Tech Stack', level: 2 },
        { id: 'quickstart', title: 'Installation & Quickstart', level: 2 },
        { id: 'lessons', title: 'Engineering Reflections', level: 2 },
        { id: 'roadmap', title: 'What’s Next', level: 2 },
      ]
    : [{ id: 'overview', title: 'Overview', level: 2 }];

  const cbsKeyFeatures = [
    {
      title: '🌐 Network & Geolocation Tools',
      desc: 'Public IP lookup with ISP/geo details, local network interface inspector, DNS record resolution, cross-platform ping, TCP port reachability tester, HTTP header inspector, and traceroute diagnostic.',
    },
    {
      title: '🛠 Developer Utilities & Local JWT',
      desc: 'JSON formatter & minifier with stdin pipe support, Base64 encoder/decoder, text & file hashing (MD5, SHA256, SHA512), UUID v4/v7 generators, regex tester, 100% local-only JWT decoder, and JSON to TypeScript generator.',
    },
    {
      title: '⚡ Cryptographic Generators',
      desc: 'Secure random password generator, developer username generator, URL slug generator, Lorem Ipsum text generator, fake dev data, color & CSS gradient generator, terminal QR codes, and secret tokens.',
    },
    {
      title: '📁 File & Archival Utilities',
      desc: 'Metadata inspector, Zip compression & extraction, pattern-based batch file renamer with --dry-run preview, file type auto-organizer, recursive file finder, and duplicate file detector.',
    },
    {
      title: '🖼 Image Optimization',
      desc: 'Image metadata inspector, image resizer, format converter (PNG, JPG, BMP), quality compressor, and multi-resolution favicon set generator (16x16 to 128x128).',
    },
    {
      title: '💻 Real-Time System Metrics',
      desc: 'System dashboard, CPU specs & load average, RAM meter with visual progress bar, disk partition usage, top resource processes, environment variable inspector with sensitive key masking, and uptime.',
    },
    {
      title: '🌍 Web Inspection Tools',
      desc: 'Metadata & OpenGraph tag extractor, robots.txt fetcher, sitemap.xml parser, HTML snapshot generator, HTTP status & latency tester, redirect chain tracer, and remote favicon finder.',
    },
    {
      title: '🔒 Security-First Architecture',
      desc: 'Powered by Node.js crypto.randomBytes, local-only offline operations, sensitive key masking, and dry-run safety modes for file operations.',
    },
  ];

  const directCommands = [
    { cmd: 'cbs ip', desc: 'Fetch public IP, country, and ISP info' },
    { cmd: 'cbs local-ip', desc: 'List local network interfaces & IP addresses' },
    { cmd: 'cbs dns google.com', desc: 'Lookup DNS records (A, AAAA, MX, TXT)' },
    { cmd: 'cbs ping google.com', desc: 'Cross-platform ICMP latency ping' },
    { cmd: 'cbs uuid', desc: 'Generate a cryptographically secure v4/v7 UUID' },
    { cmd: 'cbs password', desc: 'Generate a strong, secure random password' },
    { cmd: 'cbs qr "https://example.com"', desc: 'Generate an interactive terminal QR code' },
    { cmd: 'cbs system', desc: 'Display OS, CPU, RAM visual meter, and env stats' },
  ];

  const techStack = [
    { name: 'Node.js', role: 'Runtime environment' },
    { name: 'TypeScript', role: 'Type-safe codebase' },
    { name: 'Commander.js', role: 'CLI command routing' },
    { name: '@clack/prompts', role: 'Interactive terminal UI' },
    { name: 'Chalk', role: 'Terminal styling & colors' },
    { name: 'Ora', role: 'Terminal spinners' },
    { name: 'Zod', role: 'Schema validation' },
  ];

  const cbsRoadmap = [
    'Expanded string & text transformation utilities',
    'Enhanced cross-platform terminal compatibility',
    'Advanced file archival and multi-format compression',
    'Rich interactive terminal UI prompt controls',
    'Comprehensive documentation & API guides',
    'Automated unit & integration test suites',
    'Open-source community contribution workflows',
  ];

  const displayTags = post.tags && post.tags.length > 0 ? post.tags : [post.category];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <main className="article-shell">
        <div className="hero-orb hero-orb--violet" aria-hidden="true" />

        {/* ARTICLE HEADER */}
        <header className="article-header">
          <nav className="article-breadcrumb" aria-label="Breadcrumb">
            <Link href="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span>{post.title}</span>
          </nav>

          <div className="article-tags-row">
            <TagChip accent="violet">{post.category}</TagChip>
            {displayTags
              .filter((t) => t !== post.category)
              .map((tag) => (
                <TagChip key={tag}>{tag}</TagChip>
              ))}
          </div>

          <h1 className="article-h1">{post.title}</h1>
          <p className="article-deck">{post.description}</p>

          <div className="article-author-row">
            <Image
              src="/profile.jpeg"
              alt="Sohaib Asif"
              width={40}
              height={40}
              className="article-author-avatar"
              priority
            />
            <div className="article-author-meta">
              <span className="article-author-name">Sohaib Asif</span>
              <div className="article-meta-line">
                <span>{post.date}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
                {post.updatedDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Updated {post.updatedDate}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* FULL-WIDTH PARALLAX COVER */}
        <div className="article-cover-outer">
          <ParallaxCover>
            <PostCover
              slug={post.slug}
              title={post.title}
              category={post.category}
              tags={post.tags}
              coverImage={post.coverImage}
              priority
            />
          </ParallaxCover>
        </div>

        {/* COLLAPSIBLE MOBILE TOC (< 1100px) */}
        <div className="article-mobile-toc">
          <TableOfContents items={tocItems} mobileCollapsible />
        </div>

        {/* TWO-COLUMN BODY */}
        <div className="article-layout-grid">
          <article id="article-prose-body" className="prose">
            {isCBS ? (
              <>
                <section id="overview">
                  <h2 className="prose-h2">
                    <span>Overview &amp; Motivation</span>
                    <a href="#overview" className="heading-anchor" aria-label="Link to Overview">#</a>
                  </h2>
                  <blockquote>
                    As developers, we perform dozens of repetitive micro-tasks every day: inspecting public IP addresses, formatting JSON payloads, decoding JWT tokens, generating secure passwords or UUIDs, resizing images, and checking system resources.
                  </blockquote>
                  <p>
                    For the longest time, my workflow involved jumping between random web tools, online converters, bookmarked sites, or single-purpose npm packages. I wanted a faster, more secure solution: a single, local-first terminal toolkit accessible anytime with a simple 3-letter command.
                  </p>
                  <p>
                    That desire led me to build <strong>CBS DevTools (<code>cbs-devtools</code>)</strong> — an open-source, all-in-one developer utility CLI built with Node.js and TypeScript.
                  </p>
                </section>

                <hr />

                <section id="why-cbs">
                  <h2 className="prose-h2">
                    <span>Why I Built CBS DevTools</span>
                    <a href="#why-cbs" className="heading-anchor" aria-label="Link to Why I Built CBS DevTools">#</a>
                  </h2>
                  <p>
                    Whenever I was debugging an API or configuring a server, I needed quick answers without leaving my terminal. Opening web tools not only breaks developer flow, but pasting sensitive payload data or environment variables into third-party web converters poses real security risks.
                  </p>

                  <Callout variant="tip" title="Core design principles">
                    <p>
                      <strong>⚡ Speed &amp; Convenience:</strong> Run instant commands directly in your terminal without context switching or opening browser tabs.
                    </p>
                    <p>
                      <strong>🔒 Security &amp; Privacy:</strong> 100% local execution — cryptographically secure random generation and offline JWT parsing without sending data anywhere.
                    </p>
                    <p>
                      <strong>🎨 Intuitive DX:</strong> Both interactive arrow-key terminal prompts for discovery AND direct subcommands for power users and scripts.
                    </p>
                  </Callout>
                </section>

                <hr />

                <section id="interactive-dx">
                  <h2 className="prose-h2">
                    <span>Designing the Interactive Terminal DX</span>
                    <a href="#interactive-dx" className="heading-anchor" aria-label="Link to Interactive Terminal DX">#</a>
                  </h2>
                  <p>
                    One of my main design goals was to ensure you don’t need to memorize dozens of CLI arguments to use the tool. If you launch CBS DevTools simply with:
                  </p>
                  <CodeBlock code="cbs" language="bash" filename="terminal" />
                  <p>
                    It opens an interactive terminal interface powered by <code>@clack/prompts</code>. You can navigate between utility categories using your keyboard arrow keys or mouse clicks and follow step-by-step prompts:
                  </p>
                  <InteractiveTerminal />
                  <p>
                    For experienced CLI users or automation scripts, every utility can also be triggered directly as a single subcommand.
                  </p>
                </section>

                <hr />

                <section id="features">
                  <h2 className="prose-h2">
                    <span>Comprehensive Feature Toolkit</span>
                    <a href="#features" className="heading-anchor" aria-label="Link to Feature Toolkit">#</a>
                  </h2>
                  <p>
                    CBS DevTools brings together 7 major categories of developer utilities inside one unified package:
                  </p>
                  <div className="prose-cards-grid">
                    {cbsKeyFeatures.map((feat) => (
                      <div key={feat.title} className="prose-mini-card">
                        <h3>{feat.title}</h3>
                        <p>{feat.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <hr />

                <section id="commands">
                  <h2 className="prose-h2">
                    <span>Direct Subcommands &amp; Examples</span>
                    <a href="#commands" className="heading-anchor" aria-label="Link to Direct Subcommands">#</a>
                  </h2>
                  <p>Here are some of the direct subcommands you can run instantly in your terminal:</p>
                  <div className="prose-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Command</th>
                          <th>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {directCommands.map((item) => (
                          <tr key={item.cmd}>
                            <td><code>{item.cmd}</code></td>
                            <td>{item.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <hr />

                <section id="tech-stack">
                  <h2 className="prose-h2">
                    <span>Under the Hood: Tech Stack</span>
                    <a href="#tech-stack" className="heading-anchor" aria-label="Link to Tech Stack">#</a>
                  </h2>
                  <p>
                    Building a reliable cross-platform CLI requires choosing tools that ensure type safety, clean input handling, and crisp output rendering:
                  </p>
                  <ul>
                    {techStack.map((tech) => (
                      <li key={tech.name}>
                        <strong>{tech.name}</strong> — {tech.role}
                      </li>
                    ))}
                  </ul>
                </section>

                <hr />

                <section id="quickstart">
                  <h2 className="prose-h2">
                    <span>Installation &amp; Quickstart</span>
                    <a href="#quickstart" className="heading-anchor" aria-label="Link to Quickstart">#</a>
                  </h2>
                  <p>You can install CBS DevTools globally via npm:</p>
                  <CodeBlock code="npm install -g cbs-devtools" language="bash" filename="Global Installation" />
                  <p>Then launch the CLI anytime:</p>
                  <CodeBlock code="cbs" language="bash" filename="Launch Terminal" />
                  <p>Or run commands on-demand without installing using npx:</p>
                  <CodeBlock code="npx cbs-devtools" language="bash" filename="Run via npx" />
                </section>

                <hr />

                <section id="lessons">
                  <h2 className="prose-h2">
                    <span>Engineering Reflections &amp; Lessons Learned</span>
                    <a href="#lessons" className="heading-anchor" aria-label="Link to Engineering Reflections">#</a>
                  </h2>
                  <p>
                    Building CBS DevTools gave me a fantastic opportunity to explore developer experience (DX) from the command-line perspective.
                  </p>
                  <p>
                    While most of my work focuses on full-stack web and mobile applications, engineering a CLI required thinking deeply about command taxonomy, terminal color palettes, spinner feedback during asynchronous tasks, robust error handling, and cross-platform terminal compatibility across Windows PowerShell, macOS zsh, and Linux bash.
                  </p>
                  <p>
                    It reinforced the principle that small everyday utilities become exponentially more valuable when organized inside a cohesive, well-designed developer experience.
                  </p>
                </section>

                <hr />

                <section id="roadmap">
                  <h2 className="prose-h2">
                    <span>What’s Next</span>
                    <a href="#roadmap" className="heading-anchor" aria-label="Link to Roadmap">#</a>
                  </h2>
                  <p>Here is what I’m planning for upcoming releases:</p>
                  <ul>
                    {cbsRoadmap.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <Callout variant="info" title="Open Source Project">
                    <p>
                      Explore the open source repository on{' '}
                      <a
                        href="https://github.com/codebysohaib/cbs-devtools"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>{' '}
                      or install the package directly from{' '}
                      <a
                        href="https://www.npmjs.com/package/cbs-devtools"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        npm
                      </a>
                      .
                    </p>
                  </Callout>
                </section>
              </>
            ) : (
              <section id="overview">
                <h2 className="prose-h2">
                  <span>Overview</span>
                  <a href="#overview" className="heading-anchor" aria-label="Link to Overview">#</a>
                </h2>
                <p>{post.description}</p>
              </section>
            )}

            {/* ARTICLE FOOTER */}
            <footer className="article-footer-block">
              <div className="article-footer-tags">
                {displayTags.map((tag) => (
                  <TagChip key={tag}>{tag}</TagChip>
                ))}
              </div>

              <div className="article-mobile-share">
                <ShareBar title={post.title} url={articleUrl} />
              </div>

              <SpotlightCard className="article-author-spotlight">
                <div className="author-spot-inner">
                  <Image
                    src="/profile.jpeg"
                    alt="Sohaib Asif"
                    width={64}
                    height={64}
                    className="author-spot-avatar"
                  />
                  <div className="author-spot-copy">
                    <h3>Written by Sohaib Asif</h3>
                    <p>
                      Versatile web &amp; native Android developer passionate about building products that are fast, accessible, and shipped with care.
                    </p>
                    <div className="author-spot-links">
                      <Button href="https://github.com/codebysohaib" external variant="ghost">
                        GitHub
                      </Button>
                      <Button href="https://www.linkedin.com/in/muhammadsohaibasif/" external variant="ghost">
                        LinkedIn
                      </Button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>

              {(prevPost || nextPost) && (
                <div className="article-prev-next">
                  {prevPost && (
                    <Link href={`/blog/${prevPost.slug}`} className="prev-next-link">
                      <SpotlightCard className="prev-next-card">
                        <span className="prev-next-label">&larr; Previous</span>
                        <span className="prev-next-title">{prevPost.title}</span>
                      </SpotlightCard>
                    </Link>
                  )}
                  {nextPost && (
                    <Link href={`/blog/${nextPost.slug}`} className="prev-next-link">
                      <SpotlightCard className="prev-next-card prev-next-card--next">
                        <span className="prev-next-label">Next &rarr;</span>
                        <span className="prev-next-title">{nextPost.title}</span>
                      </SpotlightCard>
                    </Link>
                  )}
                </div>
              )}
            </footer>
          </article>

          {/* RIGHT STICKY SIDEBAR (>= 1100px) */}
          <aside className="article-sidebar" aria-label="Article navigation and sharing">
            <div className="article-sidebar-sticky">
              <TableOfContents items={tocItems} />
              <div className="sidebar-share-wrap">
                <ShareBar title={post.title} url={articleUrl} />
              </div>
            </div>
          </aside>
        </div>

        {/* RELATED POSTS */}
        <div className="container">
          <RelatedPosts
            currentSlug={post.slug}
            currentTags={post.tags}
            posts={blogPosts}
          />
        </div>

        <ContactCTA
          compact
          eyebrow="Get in touch"
          heading="Working on something similar? Let’s talk."
          description="Available for freelance projects, web applications, and native Android development."
          showSocials={false}
        />
      </main>

      <Footer />
    </>
  );
}
