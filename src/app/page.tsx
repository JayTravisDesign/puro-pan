"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';

const PRODUCTS = [
  {
    id: 'classic',
    name: 'Classic Sourdough',
    price: '$12.00',
    description: 'Our signature loaf. A blend of organic white and whole wheat flour, fermented for 36 hours for a mild tang and open crumb.',
    image: '/images/gallery/IMG_6341-min.jpg',
    ingredients: ['Organic White Flour', 'Organic Whole Wheat Flour', 'Water', 'Sea Salt'],
    cookTime: '36 Hours',
    leadTime: '2 Days'
  },
  {
    id: 'cheese-jalapeno',
    name: 'Cheese & Jalapeño Sourdough',
    price: '$15.00',
    description: 'A bold, savory rotation. Aged cheddar meets fresh jalapeño for a perfect balance of heat and sharp creaminess.',
    image: '/images/gallery/IMG_2542-min.jpg',
    ingredients: ['Organic White Flour', 'Aged Cheddar', 'Fresh Jalapeño', 'Water', 'Sea Salt'],
    cookTime: '36 Hours',
    leadTime: '2 Days'
  },
  {
    id: 'protein-mix',
    name: 'Protein Mix Sourdough',
    price: '$16.00',
    description: 'A nutrient-dense powerhouse. A custom blend of superfoods folded into our signature dough.',
    image: '/images/gallery/IMG_2293-min.jpg',
    ingredients: ['Organic White Flour', 'Edamame', 'Cranberries', 'Cashews', 'Sunflower Seeds', 'Water', 'Sea Salt'],
    cookTime: '36 Hours',
    leadTime: '2 Days'
  }
];

const GALLERY_IMAGES = [
  { id: 1, src: '/images/gallery/IMG_2671-min.jpg', caption: 'Art of the Score' },
  { id: 2, src: '/images/gallery/IMG_5095-min.jpg', caption: 'The Perfect Crumb' },
  { id: 3, src: '/images/gallery/IMG_5945-min.jpg', caption: 'Morning Bake' },
  { id: 4, src: '/images/gallery/IMG_5946-min.jpg', caption: 'Rise & Fall' },
  { id: 5, src: '/images/gallery/IMG_6135-min.jpg', caption: 'Oven Spring' },
  { id: 6, src: '/images/gallery/IMG_6182-min.jpg', caption: 'Resting Loaves' }
];

const COURSES = [
  {
    id: 'course-1on1',
    name: '30 Years of Mastery',
    price: '$99.00',
    description: 'A dedicated 1-on-1 session sharing three decades of industry expertise. Learn the disciplined process and secret science behind Joe Puro sourdough.',
    image: '/images/gallery/IMG_6370-min.jpg',
    ingredients: ['Process Science', 'Hand Shaping', 'Scoring Mastery', 'Hydration Theory'],
    cookTime: '2 Hours',
    leadTime: 'Scheduled'
  }
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [lightboxImage, setLightboxImage] = useState<typeof GALLERY_IMAGES[0] | null>(null);

  return (
    <main className={styles.main}>
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      {/* Lightbox */}
      {lightboxImage && (
        <div className={styles.lightbox} onClick={() => setLightboxImage(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightboxImage(null)}>×</button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImage.src} alt={lightboxImage.caption} className={styles.lightboxImage} />
            <p className={styles.lightboxCaption}>{lightboxImage.caption}</p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.arcText}>Since 1994</div>
          <h1 className={styles.heroTitle}>Joe&apos;s Artisan Sourdough</h1>
          <p className={styles.heroSubtitle}>by Douglas Guimaraes</p>
          <p className={styles.heroLocation}>San Antonio, Texas</p>

          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.btnPrimary}>Request a Loaf</Link>
            <Link href="/menu" className={styles.btnSecondary}>View Menu</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.aboutSplit}>
        <div className={styles.aboutImageCol}>
          <div className={styles.imageWrapper}>
            <Image src="/images/logo-reference.png" alt="Douglas Guimaraes" fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
        <div className={styles.aboutTextCol}>
          <h2 className={styles.sectionHeading}>The Legacy</h2>
          <div className={styles.aboutSeparator}></div>
          <p className={styles.aboutBody}>
            &ldquo;Before sourdough was fashionable, it was necessity. Before scale, there was discipline. Before branding, there was bread.&rdquo;
          </p>
          <p className={styles.aboutBody}>
            Joe&apos;s Artisan Sourdough is built on the legacy of Joe Guimaraes—a lifetime dedicated to craft, discipline, and the purity of process.
          </p>
          <p className={styles.aboutBody}>
            Today, Douglas Guimaraes carries that tradition forward in San Antonio, Texas, bringing sourdough culture rooted in decades of mastery.
          </p>
          <div className={styles.signature}>Douglas Guimaraes</div>
          <div className={styles.legacyText}>Honoring Joe Puro Sourdough</div>
        </div>
      </section>

      {/* Ingredients - Text Only */}
      <section className={styles.ingredients}>
        <div className={styles.container}>
          <h2 className={styles.ingredientsTitle}>The Essentials</h2>
          <div className={styles.ingredientGrid}>
            <div className={styles.ingredientItem}>
              <div className={styles.ingredientImageWrapper}>
                <Image
                  src="/images/Mother_Culture.png"
                  alt="Mother Culture"
                  width={160}
                  height={160}
                  className={`${styles.ingredientImage} ${styles.ingredientImageMother}`}
                />
              </div>
              <span className={styles.ingredientLabel}>Mother Culture</span>
            </div>
            <div className={styles.ingredientItem}>
              <div className={styles.ingredientImageWrapper}>
                <Image src="/images/Main_flower.png" alt="Organic Flour" width={160} height={160} className={styles.ingredientImage} />
              </div>
              <span className={styles.ingredientLabel}>Organic Flour</span>
            </div>
            <div className={styles.ingredientItem}>
              <div className={`${styles.ingredientImageWrapper} ${styles.largeIconWrapper}`}>
                <Image src="/images/Water.png" alt="Water" width={200} height={200} className={styles.ingredientImage} />
              </div>
              <span className={styles.ingredientLabel}>Water</span>
            </div>
            <div className={styles.ingredientItem}>
              <div className={`${styles.ingredientImageWrapper} ${styles.largeIconWrapper}`}>
                <Image src="/images/Salt.png" alt="Salt" width={200} height={200} className={styles.ingredientImage} />
              </div>
              <span className={styles.ingredientLabel}>Salt</span>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Preview */}
      <section className={styles.preview}>
        <div className={styles.container}>
          <h2 className={styles.sectionHeading} style={{ textAlign: 'center', marginBottom: '60px' }}>Signature Loaves</h2>
          <div className={styles.previewGrid}>
            {PRODUCTS.map(p => (
              <ProductCard key={p.id} product={p} onLearnMore={() => setSelectedProduct(p)} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '60px' }}>
            <Link href="/menu" className={styles.btnSecondary} style={{ borderColor: 'var(--color-crust-warm)', color: 'var(--color-crust-warm)' }}>
              Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className={styles.courses}>
        <div className={styles.container}>
          <h2 className={styles.sectionHeading} style={{ textAlign: 'center', marginBottom: '20px' }}>Courses</h2>
          <p className={styles.courseSubtitle}>One-on-One Mastery</p>
          <div className={styles.previewGrid}>
            {COURSES.map(c => (
              <ProductCard key={c.id} product={c} onLearnMore={() => setSelectedProduct(c)} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section className={styles.gallerySection}>
        <div className={styles.container}>
          <h2 className={styles.sectionHeading} style={{ textAlign: 'center', marginBottom: '60px' }}>The Process</h2>
          <div className={styles.galleryGrid}>
            {GALLERY_IMAGES.map(img => (
              <div key={img.id} className={styles.galleryItem} onClick={() => setLightboxImage(img)}>
                <img src={img.src} alt={img.caption} className={styles.galleryImage} />
                <div className={styles.galleryOverlay}>
                  <p className={styles.galleryCaption}>{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '60px' }}>
            <Link href="/gallery" className={styles.btnSecondary}>View Full Gallery</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
