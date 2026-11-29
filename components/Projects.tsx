import { projectsData, ProjectItem } from '@/lib/data';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-heading-display">Things I’ve built</h2>
        </div>

        <div className="projects-grid">
          {projectsData.map((project: ProjectItem, index: number) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
