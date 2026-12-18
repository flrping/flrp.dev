import Image from 'next/image';
import type { Project } from '@/types/project';
import Link from 'next/link';
import fullRemark from '@/lib/remark/fullRemark';
import { useEffect, useRef, useState } from 'react';

interface ProjectCardProps {
    project: Project;
    isOpen: boolean;
    onToggle: () => void;
}

const ProjectCard = ({ project, isOpen, onToggle }: ProjectCardProps) => {
    const headerRef = useRef<HTMLButtonElement>(null);
    const descriptionRef = useRef<HTMLDivElement>(null);
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);

    useEffect(() => {
        if (!isOpen || !headerRef.current || !descriptionRef.current) return;
        if (descriptionRef.current.offsetHeight <= window.innerHeight) return;
        const observer = new IntersectionObserver(([entry]) => setIsHeaderVisible(entry.isIntersecting), {
            rootMargin: '-96px 0px 0px 0px',
        });
        observer.observe(headerRef.current);
        return () => observer.disconnect();
    }, [isOpen]);

    const formatSingleDate = (year?: number, month?: number) => {
        if (year && month) {
            return new Date(year, month - 1).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
            });
        }
        if (year) return year.toString();
        return null;
    };

    const formatDate = () => {
        const start = formatSingleDate(project.year, project.month);
        if (!start) return null;
        return `${start} – ${formatSingleDate(project.endYear, project.endMonth) ?? 'Present'}`;
    };

    const stateBadge = project.state === 'maintained' && (
        <span
            title='Released and still receiving updates'
            className='text-[10px] leading-none uppercase border rounded px-1.5 py-0.5 shrink-0 text-green-600 border-green-600'
        >
            Maintained
        </span>
    );

    return (
        <div className='border border-(--border) bg-(--surface)'>
            <button
                ref={headerRef}
                type='button'
                onClick={onToggle}
                className={`px-6 py-4 w-full hover:bg-(--surface-elevated) transition-colors flex flex-row items-center gap-3 text-left cursor-pointer ${isOpen ? 'bg-(--surface-elevated)' : ''}`}
            >
                <p className='text-(--accent) uppercase truncate shrink-0'>{project.name}</p>
                <p className='text-xs text-(--foreground) truncate min-w-0 flex-1'>{project.tags.join(', ')}</p>
                {stateBadge}
                {formatDate() && <span className='text-xs text-(--foreground-muted) shrink-0'>{formatDate()}</span>}
                <i
                    className={`fa-solid fa-chevron-down text-xs text-(--foreground-muted) transition-transform ${isOpen ? 'rotate-180' : ''}`}
                ></i>
            </button>
            {isOpen && (
                <div className='p-6 border-t border-(--border) flex flex-col md:flex-row gap-6'>
                    <div className='w-full md:w-1/4 md:sticky md:top-24 self-start'>
                        {!isHeaderVisible && (
                            <div className='hidden md:block mb-5 pb-5 border-b border-(--border)'>
                                <p className='text-(--accent) uppercase'>{project.name}</p>
                                <div className='flex flex-wrap items-center gap-2 mt-1'>
                                    {stateBadge}
                                    {formatDate() && <p className='text-xs text-(--foreground-muted)'>{formatDate()}</p>}
                                </div>
                                <p className='text-xs text-(--foreground) mt-2'>{project.tags.join(', ')}</p>
                            </div>
                        )}
                        <h5 className='text-(--accent)'>Stack</h5>
                        <p className='text-sm mt-1 text-(--foreground)'>{project.stack.join(', ')}</p>
                        <div className='grid grid-cols-1 gap-2 mt-5'>
                            {project.links.map((link) => (
                                <Link
                                    className='group flex items-center justify-between w-full border border-(--border) px-3 py-2 text-sm text-(--foreground) hover:border-(--accent) hover:text-(--accent) hover:bg-(--surface-elevated) transition-colors'
                                    key={link.name}
                                    href={link.url}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                >
                                    {link.name}
                                    <i className='fa-solid fa-arrow-up-right-from-square text-xs text-(--foreground-muted) group-hover:text-(--accent)'></i>
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className='w-full md:w-3/4 md:pl-6 md:border-l border-(--border)'>
                        <div ref={descriptionRef} className='text-sm project-details-body project-card-body'>
                            {fullRemark(project.description, `/api/projects/images`, {
                                project: project.name,
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectCard;
