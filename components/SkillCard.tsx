import { SkillItem } from '@/lib/data';
import SpotlightCard from './SpotlightCard';
import TagChip from './TagChip';

function SkillGlyph({ name }: { name: string }) {
  if (name.toLowerCase().includes('android')) {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    );
  }
  if (name.toLowerCase().includes('design')) {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    );
  }
  if (name.toLowerCase().includes('backend')) {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export default function SkillCard({
  skill,
  index = 0,
}: {
  skill: SkillItem;
  index?: number;
}) {
  return (
    <SpotlightCard className={`skill-card reveal stagger-${(index % 4) + 1}`}>
      <div className="skill-icon-box">
        <SkillGlyph name={skill.name} />
      </div>
      <h3 className="skill-name">{skill.name}</h3>
      <p className="skill-desc">{skill.desc}</p>
      <div className="skill-tags">
        {skill.tags.map((tag) => (
          <TagChip key={tag}>{tag}</TagChip>
        ))}
      </div>
    </SpotlightCard>
  );
}
