"use client";

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';

const PRODUCTS = [
    {
        id: 'country',
        name: 'Classic Country',
        price: '$12.00',
        description: 'Our signature loaf. A blend of organic white and whole wheat flour, fermented for 36 hours for a mild tang and open crumb.',
        image: '/images/gallery/IMG_6341-min.jpg',
        ingredients: ['Organic White Flour', 'Organic Whole Wheat Flour', 'Water', 'Sea Salt'],
        cookTime: '36 Hours',
        leadTime: '2 Days'
    },
    {
        id: 'seed',
        name: 'Seeded Rye',
        price: '$14.00',
        description: 'Hearty and complex. Packed with toasted sesame, sunflower, and flax seeds, with a base of organic rye flour.',
        image: '/images/gallery/IMG_6182-min.jpg',
        ingredients: ['Organic Rye Flour', 'Organic Wheat Flour', 'Water', 'Sea Salt', 'Toasted Sesame Seeds', 'Sunflower Seeds', 'Flax Seeds'],
        cookTime: '48 Hours',
        leadTime: '3 Days'
    },
    {
        id: 'olive',
        name: 'Olive & Herb',
        price: '$15.00',
        description: 'Savory and aromatic. Loaded with Kalamata olives and fresh rosemary, perfect for dipping in oil.',
        image: '/images/gallery/IMG_5945-min.jpg',
        ingredients: ['Organic White Flour', 'Water', 'Sea Salt', 'Kalamata Olives', 'Fresh Rosemary'],
        cookTime: '36 Hours',
        leadTime: '2 Days'
    }
];

export default function MenuPage() {
    const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);

    return (
        <main className={styles.container}>
            <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

            <div className={styles.header}>
                <div style={{ fontFamily: 'var(--font-script)', fontSize: '2rem', color: 'var(--color-crust-warm)', marginBottom: '16px' }}>Naturally Leavened</div>
                <h1 className={styles.title}>The Sourdough Menu</h1>
                <p className={styles.subtitle}>
                    Each loaf is hand-shaped and fermented for at least 36 hours.
                    We use only organic flour, filtered water, and sea salt.
                </p>
            </div>

            <div className={styles.menuGrid}>
                {PRODUCTS.map(p => (
                    <ProductCard
                        key={p.id}
                        product={p}
                        onLearnMore={() => setSelectedProduct(p)}
                    />
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '100px' }}>
                <p style={{ marginBottom: '24px', fontFamily: 'var(--font-serif)', color: 'var(--color-text-secondary)' }}>
                    Looking for something specific?
                </p>
                <Link href="/contact" className={styles.specialOrderLink}>
                    Contact for Special Orders
                </Link>
            </div>
        </main>
    );
}
