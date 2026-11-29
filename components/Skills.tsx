import { skillsData } from '@/lib/data';
import SkillCard from './SkillCard';

export default function Skills() {
  return (
    <section id="skills" className="section-block">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">What I do</p>
          <h2 className="section-heading-display">Craft across web and mobile</h2>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
