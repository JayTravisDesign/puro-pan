"use client";

import Link from 'next/link';
import styles from './Navigation.module.css';

export default function Navigation() {
  return (
    <header className={styles.navHeader}>

      <nav className={styles.navLeft}>
        <Link href="/menu" className={styles.navLink}>Menu</Link>
        <Link href="/courses" className={styles.navLink}>Courses</Link>
        <Link href="/gallery" className={styles.navLink}>Gallery</Link>
      </nav>

      <div className={styles.brandGroup}>
        <Link href="/" className={styles.logoLink}>
          <img
            src="/images/Puro_Pan_Logo.png"
            alt="Joe's Artisan Sourdough"
            className={styles.breadLogo}
          />
        </Link>
      </div>

      <nav className={styles.navRight}>
        <Link href="/notes" className={styles.navLink}>Notes</Link>
        <Link href="/about" className={styles.navLink}>About</Link>
        <Link href="/locations" className={styles.navLink}>Locations</Link>
        <Link href="/contact" className={styles.orderBtn}>Inquire</Link>
      </nav>
    </header>
  );
}
