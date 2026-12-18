import type { Partner } from '@/types/partner';

interface PartnerCardProps {
    partner: Partner;
}

const PartnerCard = ({ partner }: PartnerCardProps) => {
    return (
        <a
            className='group px-6 py-4 border border-(--border) bg-(--surface) hover:bg-(--surface-elevated) transition-colors flex flex-row items-center gap-3'
            href={partner.link}
            target='_blank'
            rel='noopener noreferrer'
        >
            <p className='text-(--accent) uppercase truncate shrink-0'>{partner.name}</p>
            <p className='text-xs text-(--foreground) truncate min-w-0'>{partner.type}</p>
            <span className='text-xs text-(--foreground-muted) shrink-0 ml-auto'>{partner.text}</span>
            <i className='fa-solid fa-arrow-up-right-from-square text-xs text-(--foreground-muted) group-hover:text-(--accent)'></i>
        </a>
    );
};

export default PartnerCard;
