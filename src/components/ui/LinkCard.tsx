import type { Link } from '@/types/link';

interface LinkCardProps {
    link: Link;
}

const LinkCard = ({ link }: LinkCardProps) => {
    return (
        <a
            className='group px-6 py-4 border border-(--border) bg-(--surface) hover:bg-(--surface-elevated) transition-colors flex flex-row items-center gap-3'
            href={link.link}
            target='_blank'
            rel='noopener noreferrer'
        >
            <p className='text-(--accent) uppercase truncate shrink-0'>{link.name}</p>
            <p className='text-xs text-(--foreground) truncate min-w-0'>{link.type}</p>
            <span className='text-xs text-(--foreground-muted) shrink-0 ml-auto'>{link.text}</span>
            <i className='fa-solid fa-arrow-up-right-from-square text-xs text-(--foreground-muted) group-hover:text-(--accent)'></i>
        </a>
    );
};

export default LinkCard;
