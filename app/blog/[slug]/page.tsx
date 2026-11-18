import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClientRevealInitializer from '@/components/ClientRevealInitializer';
import ArticleHeader from '@/components/ArticleHeader';
import CodeBlock from '@/components/CodeBlock';
import InteractiveTerminal from '@/components/InteractiveTerminal';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import TableOfContents, { TOCItem } from '@/components/TableOfContents';
import { blogPosts } from '@/lib/blog';
import Link from 'next/link';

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
          url: `${siteUrl}/profile.jpeg`,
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
      images: [`${siteUrl}/profile.jpeg`],
    },
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codebysohaib.dev';
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${siteUrl}/profile.jpeg`,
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
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${siteUrl}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  const isCBS = post.slug === 'introducing-cbs-devtools';

  const cbsKeyFeatures = [
    {
      icon: 'fa-network-wired',
      title: '🌐 Network & Geolocation Tools',
      desc: 'Public IP lookup with ISP/geo details, local network interface inspector, DNS record resolution, cross-platform ping, TCP port reachability tester, HTTP header inspector, and traceroute diagnostic.',
    },
    {
      icon: 'fa-code',
      title: '🛠 Developer Utilities & Local JWT',
      desc: 'JSON formatter & minifier with stdin pipe support, Base64 encoder/decoder, text & file hashing (MD5, SHA256, SHA512), UUID v4/v7 generators, regex tester, 100% local-only JWT decoder, and JSON to TypeScript generator.',
    },
    {
      icon: 'fa-key',
      title: '⚡ Cryptographic Generators',
      desc: 'Secure random password generator, developer username generator, URL slug generator, Lorem Ipsum text generator, fake dev data, color & CSS gradient generator, terminal QR codes, and secret tokens.',
    },
    {
      icon: 'fa-folder-tree',
      title: '📁 File & Archival Utilities',
      desc: 'Metadata inspector, Zip compression & extraction, pattern-based batch file renamer with --dry-run preview, file type auto-organizer, recursive file finder, and duplicate file detector.',
    },
    {
      icon: 'fa-image',
      title: '🖼 Image Optimization',
      desc: 'Image metadata inspector, image resizer, format converter (PNG, JPG, BMP), quality compressor, and multi-resolution favicon set generator (16x16 to 128x128).',
    },
    {
      icon: 'fa-microchip',
      title: '💻 Real-Time System Metrics',
      desc: 'System dashboard, CPU specs & load average, RAM meter with visual progress bar, disk partition usage, top resource processes, environment variable inspector with sensitive key masking, and uptime.',
    },
    {
      icon: 'fa-globe',
      title: '🌍 Web Inspection Tools',
      desc: 'Metadata & OpenGraph tag extractor, robots.txt fetcher, sitemap.xml parser, HTML snapshot generator, HTTP status & latency tester, redirect chain tracer, and remote favicon finder.',
    },
    {
      icon: 'fa-shield-halved',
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
    { name: 'Node.js', role: 'Runtime environment', icon: 'fa-brands fa-node-js' },
    { name: 'TypeScript', role: 'Type-safe codebase', icon: 'fa-code' },
    { name: 'Commander.js', role: 'CLI command routing', icon: 'fa-terminal' },
    { name: '@clack/prompts', role: 'Interactive terminal UI', icon: 'fa-sliders' },
    { name: 'Chalk', role: 'Terminal styling & colors', icon: 'fa-palette' },
    { name: 'Ora', role: 'Terminal spinners', icon: 'fa-spinner' },
    { name: 'Zod', role: 'Schema validation', icon: 'fa-check-double' },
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
      <ClientRevealInitializer />
      <ReadingProgressBar />
      <Navbar />

      <main className="article-page-wrapper">
        <div className="article-hero-bg" aria-hidden="true" />

        <div className="article-page-container">
          <ArticleHeader post={post} />

          <article className="article-main-content">
            {isCBS ? (
              <>
                {/* OVERVIEW & MOTIVATION */}
                <section id="overview" className="article-section">
                  <div className="article-callout-box">
                    <i className="fas fa-quote-left callout-quote-icon"></i>
                    <p className="article-lead">
                      As developers, we perform dozens of repetitive micro-tasks every day: inspecting public IP addresses, formatting JSON payloads, decoding JWT tokens, generating secure passwords or UUIDs, resizing images, and checking system resources.
                    </p>
                  </div>

                  <p>
                    For the longest time, my workflow involved jumping between random web tools, online converters, bookmarked sites, or single-purpose npm packages. I wanted a faster, more secure solution: a single, local-first terminal toolkit accessible anytime with a simple 3-letter command.
                  </p>
                  <p>
                    That desire led me to build <strong>CBS DevTools (<code>cbs-devtools</code>)</strong> — an open-source, all-in-one developer utility CLI built with Node.js and TypeScript.
                  </p>
                </section>

                {/* WHY I BUILT CBS DEVTOOLS */}
                <section id="why-cbs" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> Why I Built CBS DevTools
                  </h2>
                  <p>
                    Whenever I was debugging an API or configuring a server, I needed quick answers without leaving my terminal. Opening web tools not only breaks developer flow, but pasting sensitive payload data or environment variables into third-party web converters poses real security risks.
                  </p>

                  <div className="principles-grid">
                    <div className="principle-card">
                      <div className="principle-icon-wrapper">
                        <i className="fas fa-bolt"></i>
                      </div>
                      <h3>⚡ Speed &amp; Convenience</h3>
                      <p>Run instant commands directly in your terminal without context switching or opening browser tabs.</p>
                    </div>

                    <div className="principle-card">
                      <div className="principle-icon-wrapper">
                        <i className="fas fa-user-shield"></i>
                      </div>
                      <h3>🔒 Security &amp; Privacy</h3>
                      <p>100% local execution — cryptographically secure random generation and offline JWT parsing without sending data anywhere.</p>
                    </div>

                    <div className="principle-card">
                      <div className="principle-icon-wrapper">
                        <i className="fas fa-wand-magic-sparkles"></i>
                      </div>
                      <h3>🎨 Intuitive DX</h3>
                      <p>Both interactive arrow-key terminal prompts for discovery AND direct subcommands for power users and scripts.</p>
                    </div>
                  </div>
                </section>

                {/* INTERACTIVE TERMINAL DX */}
                <section id="interactive-dx" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> Designing the Interactive Terminal DX
                  </h2>
                  <p>
                    One of my main design goals was to ensure you don&apos;t need to memorize dozens of CLI arguments to use the tool. If you launch CBS DevTools simply with:
                  </p>

                  <CodeBlock code="cbs" language="bash" filename="terminal" />

                  <p>
                    It opens an interactive terminal interface powered by <code>@clack/prompts</code>. You can navigate between utility categories using your keyboard arrow keys or mouse clicks and follow step-by-step prompts:
                  </p>

                  <InteractiveTerminal />

                  <p className="mt-4">
                    For experienced CLI users or automation scripts, every utility can also be triggered directly as a single subcommand.
                  </p>
                </section>

                {/* FEATURE TOOLKIT */}
                <section id="features" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> Comprehensive Feature Toolkit
                  </h2>
                  <p>
                    CBS DevTools brings together 7 major categories of developer utilities inside one unified package:
                  </p>

                  <div className="article-feature-grid">
                    {cbsKeyFeatures.map((feat) => (
                      <div key={feat.title} className="feature-card">
                        <div className="feature-card-header">
                          <div className="feature-icon">
                            <i className={`fas ${feat.icon}`}></i>
                          </div>
                          <h3 className="feature-card-title">{feat.title}</h3>
                        </div>
                        <p className="feature-card-desc">{feat.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* DIRECT COMMAND EXAMPLES */}
                <section id="commands" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> Direct Subcommands &amp; Examples
                  </h2>
                  <p>
                    Here are some of the direct subcommands you can run instantly in your terminal:
                  </p>

                  <div className="direct-commands-grid">
                    {directCommands.map((item) => (
                      <div key={item.cmd} className="direct-command-card">
                        <CodeBlock code={item.cmd} language="bash" />
                        <div className="command-desc-row">
                          <i className="fas fa-info-circle desc-icon"></i>
                          <span>{item.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* TECH STACK */}
                <section id="tech-stack" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> Under the Hood: Tech Stack
                  </h2>
                  <p>
                    Building a reliable cross-platform CLI requires choosing tools that ensure type safety, clean input handling, and crisp output rendering:
                  </p>

                  <div className="tech-stack-container">
                    {techStack.map((tech) => (
                      <div key={tech.name} className="tech-stack-chip">
                        <i className={`${tech.icon} tech-chip-icon`}></i>
                        <div className="tech-chip-content">
                          <strong className="tech-chip-name">{tech.name}</strong>
                          <span className="tech-chip-role">{tech.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* INSTALLATION & QUICKSTART */}
                <section id="quickstart" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> Installation &amp; Quickstart
                  </h2>
                  <p>
                    You can install CBS DevTools globally via npm:
                  </p>
                  <CodeBlock code="npm install -g cbs-devtools" language="bash" filename="Global Installation" />

                  <p className="mt-4">
                    Then launch the CLI anytime:
                  </p>
                  <CodeBlock code="cbs" language="bash" filename="Launch Terminal" />

                  <p className="mt-4">
                    Or run commands on-demand without installing using npx:
                  </p>
                  <CodeBlock code="npx cbs-devtools" language="bash" filename="Run via npx" />
                </section>

                {/* LESSONS LEARNED */}
                <section id="lessons" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> Engineering Reflections &amp; Lessons Learned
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

                {/* ROADMAP */}
                <section id="roadmap" className="article-section">
                  <h2 className="section-heading">
                    <span className="heading-hash">#</span> What&apos;s Next
                  </h2>
                  <p>Here is what I&apos;m planning for upcoming releases:</p>

                  <div className="roadmap-container">
                    <ul className="article-roadmap-list">
                      {cbsRoadmap.map((item) => (
                        <li key={item} className="roadmap-item">
                          <span className="roadmap-badge">
                            <i className="fas fa-check"></i>
                          </span>
                          <span className="roadmap-text">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* CALL TO ACTION CARD */}
                <div id="cta" className="article-cta-hero">
                  <div className="cta-glow-overlay" />
                  <div className="cta-content">
                    <div className="cta-badge">
                      <i className="fas fa-star"></i> Open Source Project
                    </div>
                    <h3 className="cta-title">
                      Ready to level up your developer workflow?
                    </h3>
                    <p className="cta-subtitle">
                      Explore the open source repository on GitHub or install the package directly from npm.
                    </p>
                    <div className="article-cta-btns">
                      <a
                        href="https://github.com/codebysohaib/cbs-devtools"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary cta-btn"
                      >
                        <i className="fab fa-github btn-icon"></i> View on GitHub
                      </a>
                      <a
                        href="https://www.npmjs.com/package/cbs-devtools"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost cta-btn"
                      >
                        <i className="fab fa-npm btn-icon"></i> Install from npm
                      </a>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="article-section">
                  <p className="article-lead">{post.description}</p>
                </div>
                <div className="article-cta-hero">
                  <div className="cta-content">
                    <h3 className="cta-title">
                      Have questions or feedback?
                    </h3>
                    <div className="article-cta-btns">
                      <Link href="/#contact" className="btn-primary cta-btn">
                        Get In Touch
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            )}
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
