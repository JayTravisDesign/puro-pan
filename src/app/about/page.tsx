import Image from 'next/image';
import styles from './page.module.css';

export default function AboutPage() {
    return (
        <main className={styles.container}>
            <div className={styles.splitLayout}>
                {/* Fixed Image Column */}
                <div className={styles.imageCol}>
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/images/logo-reference.png"
                            alt="Douglas Guimaraes - Master Baker"
                            fill
                            style={{ objectFit: 'cover' }}
                            priority
                        />
                    </div>
                </div>

                {/* Scrolling Text Column */}
                <div className={styles.textCol}>
                    <div className={styles.textContent}>
                        <h1 className={styles.title}>The Baker</h1>
                        <div className={styles.separator}></div>

                        <p className={styles.paragraph}>
                            &ldquo;Before sourdough was fashionable, it was necessity.
                            Before scale, there was discipline.
                            Before branding, there was bread.&rdquo;
                        </p>

                        <p className={styles.paragraph}>
                            Douglas Guimaraes brings over 30 years of discipline to the oven.
                            His journey began in Colombia, shaped by his father Joe&apos;s dedication
                            to craft and quality—a legacy that lives on in every loaf.
                        </p>

                        <p className={styles.paragraph}>
                            In Panama, Douglas was a key contributor to The Bread Company,
                            an early pioneer of modern bakery culture in the region. He helped
                            introduce a new model for bread—one built on consistency, discipline,
                            and respect for the process.
                        </p>

                        <p className={styles.paragraph}>
                            But trends come and go. Systems scale and collapse.
                            What remains is the work itself.
                        </p>

                        <p className={styles.paragraph}>
                            Today, Douglas has returned to the essentials: organic flour, water,
                            and salt. No additives. No shortcuts. No trends chased.
                        </p>

                        <p className={styles.paragraph}>
                            Based in San Antonio, Joe&apos;s Artisan Sourdough honors the legacy of Joe Guimaraes
                            while bringing decades of sourdough mastery to Texas. Each loaf is
                            baked by Douglas Guimaraes, carrying forward a tradition of
                            discipline, patience, and four ingredients only.
                        </p>

                        <p className={styles.paragraph}>
                            Time over speed.<br />
                            Process over volume.<br />
                            Ingredients over marketing.<br />
                            Mastery over novelty.
                        </p>

                        <p className={styles.paragraph}>
                            This is not a new bakery. This is not a startup.
                            This is the continuation of work that has been happening
                            quietly for decades.
                        </p>

                        <div className={styles.signature}>
                            Douglas Guimaraes
                        </div>

                        <div className={styles.legacy}>
                            In memory of Joe Guimaraes<br />
                            <span className={styles.legacySubtext}>Don Joe Sourdough</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
