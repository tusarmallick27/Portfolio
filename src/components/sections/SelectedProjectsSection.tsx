import { useState } from 'react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EditorialReveal } from '@/src/components/motion/MotionPrimitives';
import { ProjectCard } from '@/src/components/projects/ProjectCard';
import { ProjectsDirectoryModal } from '@/src/components/projects/ProjectsDirectoryModal';
import { SELECTED_PROJECTS, type ProjectItem } from '@/src/data/projects';

export function SelectedProjectsSection() {
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  const openDirectory = (project: ProjectItem | null) => {
    setInspectedProject(project);
    setDirectoryOpen(true);
  };

  const closeDirectory = () => {
    setDirectoryOpen(false);
    setInspectedProject(null);
  };

  return (
    <EditorialBand id="projects" className="border-t-0">
      <EditorialSectionHeader
        title="Selected Projects"
        actionLabel="View All Projects"
        onActionClick={() => openDirectory(null)}
        className="mb-6 border-b border-[var(--border-hairline)] pb-4 sm:mb-7"
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SELECTED_PROJECTS.map((project, index) => (
          <EditorialReveal key={project.id} delay={index * 0.04} className="h-full">
            <ProjectCard
              project={project}
              onInspect={(item) => openDirectory(item)}
            />
          </EditorialReveal>
        ))}
      </div>

      <ProjectsDirectoryModal
        isOpen={directoryOpen}
        selectedProject={inspectedProject}
        onSelectProject={setInspectedProject}
        onClose={closeDirectory}
      />
    </EditorialBand>
  );
}
