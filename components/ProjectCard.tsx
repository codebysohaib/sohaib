import { ProjectItem } from '@/lib/data';
import SpotlightCard from './SpotlightCard';
import BrowserMockup from './BrowserMockup';
import PhoneMockup from './PhoneMockup';
import TagChip from './TagChip';

function ProjectShot({ project }: { project: ProjectItem }) {
  const name = project.name.toLowerCase();

  if (name.includes('al mohid')) {
    return (
      <div className="shot-dual">
        <BrowserMockup url="almohidkitchenhub.vercel.app" className="shot-dual-browser" />
        <PhoneMockup className="shot-dual-phone" />
      </div>
    );
  }

  if (name.includes('xenvo')) {
    return (
      <BrowserMockup
        url="xenvo.codebysohaib.dev"
        variant="pos"
        className="shot-browser"
      />
    );
  }

  if (
    project.type.toLowerCase().includes('android') ||
    name.includes('learnspace') ||
    name.includes('unilink')
  ) {
    return <PhoneMockup className="shot-phone" />;
  }

  const host = project.url
    ? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'codebysohaib.dev';

  return <BrowserMockup url={host} className="shot-browser" />;
}

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: ProjectItem;
  index?: number;
}) {
  const isComingSoon =
    !project.url && project.tags.some((t) => t.toLowerCase().includes('coming soon'));

  const cardInner = (
    <SpotlightCard
      as="article"
      className={`project-card-v2 reveal stagger-${(index % 2) + 1}`}
    >
      <div className={`project-shot project-shot--${(index % 6) + 1}`}>
        <div className="project-shot-stage">
          <ProjectShot project={project} />
        </div>
        {isComingSoon && (
          <span className="project-coming-badge">Coming soon</span>
        )}
      </div>

      <div className="project-card-body">
        <div className="project-card-top">
          <span className="project-category">{project.type}</span>
          {project.url && (
            <span className="project-ext-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          )}
        </div>
        <h3 className="project-card-title">{project.name}</h3>
        <p className="project-card-desc">{project.desc}</p>
        <div className="project-card-tags">
          {project.tags
            .filter((t) => !isComingSoon || t.toLowerCase() !== 'coming soon')
            .map((tag) => (
              <TagChip key={tag}>{tag}</TagChip>
            ))}
        </div>
      </div>
    </SpotlightCard>
  );

  if (project.url) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.name} — ${project.type}`}
        className="project-card-anchor"
      >
        {cardInner}
      </a>
    );
  }

  return (
    <div className="project-card-static">
      {cardInner}
    </div>
  );
}
