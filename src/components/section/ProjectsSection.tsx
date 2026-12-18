import ProjectCard from '@/components/ui/ProjectCard';
import SkeletonProjectCard from '../ui/SkeletonProjectCard';
import { fetchProjects } from '@/lib/api/fetcher';
import useSWR from 'swr';
import { Project } from '@/types/project';
import { useState } from 'react';

const ProjectsSection = () => {
    const { data, error, isLoading } = useSWR('/api/projects', fetchProjects);
    const [openProject, setOpenProject] = useState<string | null>(null);

    if (error) {
        return <div>Error fetching projects</div>;
    }

    return (
        <div className='pt-30 pb-10'>
            <h1 className='text-center mb-5 text-(--accent) text-xl uppercase'>PROJECTS</h1>
            <div id='projects' className='max-w-7xl mx-auto px-4'>
                <div className='flex flex-col gap-3'>
                    {isLoading
                        ? Array.from({ length: 9 }).map((_, index) => <SkeletonProjectCard key={index} />)
                        : data?.map((project: Project) => (
                              <ProjectCard
                                  key={project.name}
                                  project={project}
                                  isOpen={openProject === project.name}
                                  onToggle={() => setOpenProject(openProject === project.name ? null : project.name)}
                              />
                          ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectsSection;
