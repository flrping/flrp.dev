'use client';

import { fetchPost } from '@/lib/api/fetcher';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { formatDateForPath, parseAndNormalizeDate, formatDateTime } from '@/lib/time';
import useSWR from 'swr';
import { useMemo } from 'react';
import FadeContainer from '../ui/FadeContainer';
import fullRemark from '@/lib/remark/fullRemark';

const BlogPostSection = () => {
    const { slug } = useParams();
    const { data: post, error, isLoading } = useSWR(`/api/posts/${slug}`, () => fetchPost(slug as string));

    const linkDate = useMemo(() => {
        if (!post) return null;
        return (dateString: string) => {
            const normalizedDate = parseAndNormalizeDate(dateString);
            return formatDateForPath(normalizedDate);
        };
    }, [post]);

    if (isLoading) {
        return (
            <div className='flex justify-center items-center min-h-[calc(100vh-112px)]'>
                <div className='spinner-border' role='status'></div>
            </div>
        );
    }

    const formattedDate = !post ? null : formatDateTime(post.date);

    return (
        <div>
            <FadeContainer isLoading={isLoading}>
                {error || !post || !linkDate ? (
                    <article className='blog-post mt-30'>
                        <Link href='/blog' className='blog-post-back'>
                            <i className='fa-solid fa-arrow-left mr-2'></i>
                            Back to blog
                        </Link>
                        <h1 className='blog-post-title'>Post Not Found</h1>
                        <p>
                            We could not find the blog post you were looking for. It may have been removed or the URL is
                            incorrect.
                        </p>
                    </article>
                ) : (
                    <article className='blog-post mt-20'>
                        {post.banner && (
                            <div className='blog-post-banner'>
                                <picture>
                                    <source
                                        srcSet={`/api/posts/images?name=banner.webp&post=${linkDate(post.date)}`}
                                        type='image/webp'
                                    />
                                    <img
                                        className='blog-post-banner-image'
                                        src={`/api/posts/images?name=banner.webp&post=${linkDate(post.date)}`}
                                        alt='Banner'
                                    />
                                </picture>
                            </div>
                        )}
                        <header className='blog-post-header'>
                            <Link href='/blog' className='blog-post-back'>
                                <i className='fa-solid fa-arrow-left mr-2'></i>
                                Back to blog
                            </Link>
                            <div className='flex flex-row items-center gap-4'>
                                <h1 className='blog-post-title'>{post.title}</h1>
                                <Link
                                    href={`https://github.com/flrping/flrp.dev/blob/main/src/assets/blog/${linkDate(post.date)}/content.md`}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='ml-auto text-lg text-(--foreground-muted) hover:text-(--accent)'
                                    title='View post on GitHub'
                                    aria-label='View post on GitHub'
                                >
                                    <i className='fa-brands fa-github'></i>
                                </Link>
                                <Link
                                    href={`https://twitter.com/intent/tweet?url=https://flrp.dev/blog/${post.slug}`}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='text-lg text-(--foreground-muted) hover:text-(--accent)'
                                    title='Share'
                                    aria-label='Share'
                                >
                                    <i className='fa-solid fa-share-nodes'></i>
                                </Link>
                            </div>
                            <div className='blog-post-meta'>
                                <time className='blog-post-date' dateTime={post.date}>
                                    {formattedDate?.date}
                                    {' at '}
                                    {formattedDate?.time}
                                </time>
                                {post.tags && (
                                    <div className='blog-post-tags'>
                                        {post.tags.map((tag) => (
                                            <span key={tag} className='blog-post-tag'>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </header>
                        <div className='blog-post-body'>
                            {fullRemark(post.content, `/api/posts/images`, { post: linkDate(post.date) })}
                        </div>
                    </article>
                )}
            </FadeContainer>
        </div>
    );
};

export default BlogPostSection;
