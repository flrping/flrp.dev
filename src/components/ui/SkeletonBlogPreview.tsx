const SkeletonBlogPreview = () => {
    return (
        <div className='p-5 border border-(--border) bg-(--surface)'>
            <div className='skeleton h-7 w-2/3' />
            <div className='skeleton h-15 w-full mt-3' />
            <div className='mt-4 pt-3 border-t border-(--border)'>
                <div className='skeleton h-5 w-1/2' />
            </div>
        </div>
    );
};

export default SkeletonBlogPreview;
