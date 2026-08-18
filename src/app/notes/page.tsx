"use client";

import Link from 'next/link';
import styles from './page.module.css';

const BLOG_POSTS = [
    {
        id: 'on-fermentation',
        title: 'On Fermentation',
        excerpt: 'Time is not an ingredient. It is the process itself. Thirty-six hours minimum. No shortcuts.',
        date: 'December 2024',
        readTime: '4 min read',
        image: '/images/gallery/IMG_5946-min.jpg'
    },
    {
        id: 'three-ingredients',
        title: 'Three Ingredients Only',
        excerpt: 'Organic flour. Water. Salt. Everything else is noise. This is not minimalism—it is clarity.',
        date: 'November 2024',
        readTime: '3 min read',
        image: '/images/gallery/IMG_6341-min.jpg'
    },
    {
        id: 'the-ear',
        title: 'The Ear',
        excerpt: 'A proper score is not decoration. It controls expansion. It reveals structure. It earns its place.',
        date: 'October 2024',
        readTime: '5 min read',
        image: '/images/gallery/IMG_2671-min.jpg'
    },
    {
        id: 'before-trends',
        title: 'Before Trends',
        excerpt: 'We were baking sourdough when it was necessity, not fashion. The work has not changed.',
        date: 'September 2024',
        readTime: '6 min read',
        image: '/images/gallery/IMG_6182-min.jpg'
    },
    {
        id: 'heat-and-steam',
        title: 'Heat and Steam',
        excerpt: 'The oven knows. Temperature and humidity are not variables—they are requirements.',
        date: 'August 2024',
        readTime: '4 min read',
        image: '/images/gallery/IMG_6135-min.jpg'
    },
    {
        id: 'legacy',
        title: 'Legacy',
        excerpt: 'This is the work of Joe. I am simply continuing it. The bread does not care who holds the peel.',
        date: 'July 2024',
        readTime: '7 min read',
        image: '/images/gallery/IMG_6370-min.jpg'
    }
];

export default function NotesPage() {
    return (
        <main className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Notes</h1>
                <p className={styles.subtitle}>
                    Observations on craft, process, and time
                </p>
            </div>

            <div className={styles.grid}>
                {BLOG_POSTS.map((post) => (
                    <Link
                        key={post.id}
                        href={`/notes/${post.id}`}
                        className={styles.card}
                    >
                        <div
                            className={styles.cardImage}
                            style={{ backgroundImage: `url(${post.image})` }}
                        >
                            <div className={styles.cardOverlay}>
                                <span className={styles.readMore}>Read</span>
                            </div>
                        </div>
                        <div className={styles.cardContent}>
                            <div className={styles.cardMeta}>
                                <span>{post.date}</span>
                                <span className={styles.dot}>•</span>
                                <span>{post.readTime}</span>
                            </div>
                            <h2 className={styles.cardTitle}>{post.title}</h2>
                            <p className={styles.cardExcerpt}>{post.excerpt}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </main>
    );
}
