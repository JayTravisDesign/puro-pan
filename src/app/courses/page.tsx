import Link from 'next/link';
import styles from './page.module.css';
import ProductCard from '@/components/ProductCard';

const COURSES = [
    {
        id: 'mastery-intro',
        name: 'Mastery Introduction',
        price: 'Free / Intro',
        description: 'A 30-minute consultation on the discipline of sourdough. Learn from 30 years of industry expertise in a 1-on-1 session with Douglas.',
        image: '/images/gallery/IMG_6370-min.jpg',
        ingredients: ['Industry History', 'Process Philosophy', 'Q&A Session', 'Discipline Theory'],
        cookTime: '30 Mins',
        leadTime: 'Scheduled'
    },
    {
        id: 'course-1on1',
        name: 'The Art of Sourdough',
        price: '$99.00',
        description: 'Work 1-on-1 with Douglas to learn the process and science of bread making. Master the art of sourdough from starter to finish.',
        image: '/images/gallery/IMG_5095-min.jpg',
        ingredients: ['Process Science', 'Hand Shaping', 'Scoring Mastery', 'Hydration Theory'],
        cookTime: '2 Hours',
        leadTime: 'Scheduled'
    },
    {
        id: 'group-workshop',
        name: 'Group Workshop',
        price: '$150.00',
        description: 'A hands-on group session where we dive deep into dough handling and fermentation. Perfect for small groups of enthusiasts.',
        image: '/images/gallery/IMG_6182-min.jpg',
        ingredients: ['Bulk Fermentation', 'Dough Handling', 'Temperature Control', 'Baking Environment'],
        cookTime: '4 Hours',
        leadTime: 'Monthly'
    }
];

export default function CoursesPage() {
    return (
        <main className={styles.container}>
            <div className={styles.header}>
                <div className={styles.preTitle}>Education & Mastery</div>
                <h1 className={styles.title}>Bread Making Courses</h1>
                <p className={styles.subtitle}>
                    Learn the discipline behind the loaf. We share the science and art
                    of sourdough, from starter maintenance to the final score.
                </p>
            </div>

            <div className={styles.courseGrid}>
                {COURSES.map(c => (
                    <ProductCard
                        key={c.id}
                        product={c}
                    />
                ))}
            </div>

            <div className={styles.workshopInfo}>
                <div className={styles.infoCol}>
                    <h2 className={styles.infoTitle}>One-on-One Mastery</h2>
                    <p className={styles.infoText}>
                        Personalized sessions tailored to your skill level. Whether you&apos;re
                        starting your first jar of starter or refining your open crumb
                        techniques, Douglas provides direct, disciplined guidance.
                    </p>
                    <Link href="/contact" className={styles.btnPrimary}>Inquire About 1-on-1</Link>
                </div>
                <div className={styles.infoCol}>
                    <h2 className={styles.infoTitle}>The Process</h2>
                    <p className={styles.infoText}>
                        We don&apos;t teach recipes; we teach process. You&apos;ll learn how to read
                        your dough, understand the influence of environment, and master
                        the three essential ingredients.
                    </p>
                    <Link href="/about" className={styles.btnSecondary}>Our Philosophy</Link>
                </div>
            </div>
        </main>
    );
}
