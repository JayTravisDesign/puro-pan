"use client";

import { useEffect, useRef } from 'react';
import styles from './page.module.css';

const GALLERY_ITEMS = [
    { id: 1, type: 'tall', caption: 'The Crumb', src: '/images/gallery/IMG_5095-min.jpg' },
    { id: 2, type: 'square', caption: 'Morning Ritual', src: '/images/gallery/IMG_5945-min.jpg' },
    { id: 3, type: 'wide', caption: 'Fermentation', src: '/images/gallery/IMG_5946-min.jpg' },
    { id: 4, type: 'square', caption: 'Scoring', src: '/images/gallery/IMG_2671-min.jpg' },
    { id: 5, type: 'tall', caption: 'The Oven', src: '/images/gallery/IMG_6135-min.jpg' },
    { id: 6, type: 'square', caption: 'Hands at Work', src: '/images/gallery/IMG_6182-min.jpg' },
    { id: 7, type: 'wide', caption: 'Fresh Baked', src: '/images/gallery/IMG_6342-min.jpg' },
    { id: 8, type: 'square', caption: 'Organic Flour', src: '/images/gallery/IMG_6341-min.jpg' },
    { id: 9, type: 'tall', caption: 'Steam Rising', src: '/images/gallery/IMG_6343-min.jpg' },
];

export default function GalleryPage() {
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const handleScroll = () => {
            itemsRef.current.forEach((item) => {
                if (!item) return;

                const rect = item.getBoundingClientRect();
                const windowHeight = window.innerHeight;

                const visiblePercentage = Math.max(
                    0,
                    Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height))
                );

                const opacity = Math.min(1, visiblePercentage * 1.5);
                const translateY = (1 - visiblePercentage) * 40;

                item.style.opacity = opacity.toString();
                item.style.transform = `translateY(${translateY}px)`;
            });
        };

        handleScroll();

        let ticking = false;
        const scrollListener = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', scrollListener);
        return () => window.removeEventListener('scroll', scrollListener);
    }, []);

    return (
        <main className={styles.container}>
            <div className={styles.header}>
                <div className={styles.flowerWrapper}>
                    <img src="/images/Main_flower.png" alt="Decorative Flower" className={styles.flowerImage} />
                </div>
                <h1 className={styles.title}>Gallery</h1>
                <p className={styles.subtitle}>A visual journey through the process</p>
            </div>

            <div className={styles.grid}>
                {GALLERY_ITEMS.map((item, index) => (
                    <div
                        key={item.id}
                        ref={(el) => { itemsRef.current[index] = el; }}
                        className={`${styles.item} ${styles[item.type]}`}
                        style={{ opacity: 0, transform: 'translateY(40px)' }}
                    >
                        <div className={styles.imagePlaceholder}>
                            <img src={item.src} alt={item.caption} className={styles.galleryImage} />
                        </div>
                        <div className={styles.caption}>{item.caption}</div>
                    </div>
                ))}
            </div>
        </main>
    );
}
