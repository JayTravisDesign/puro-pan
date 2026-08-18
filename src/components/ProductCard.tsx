"use client";

import Link from 'next/link';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: {
        id: string;
        name: string;
        price: string;
        description: string;
        image?: string;
    };
    onLearnMore?: () => void;
}

export default function ProductCard({ product, onLearnMore }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <div
                className={styles.imagePlaceholder}
                style={product.image ? { backgroundImage: `url(${product.image})` } : {}}
                onClick={onLearnMore ? () => onLearnMore() : undefined}
            >
                {!product.image && (
                    <div className={styles.placeholderIcon}>
                        <svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M 20,60 Q 100,10 180,60"
                                stroke="currentColor"
                                strokeWidth="3"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M 30,58 Q 100,18 170,58"
                                stroke="currentColor"
                                strokeWidth="3"
                                fill="none"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                )}
                <div className={styles.imageOverlay}>
                    <span className={styles.viewText}>View Details</span>
                </div>
            </div>

            <div className={styles.content}>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.shortDesc}>{product.description}</p>
                <div className={styles.footer}>
                    <div className={styles.price}>{product.price}</div>
                    <div className={styles.ctaGroup}>
                        <Link
                            href={`/contact?product=${encodeURIComponent(product.name)}`}
                            className={styles.inquireBtn}
                            onClick={(e) => e.stopPropagation()}
                        >
                            Inquire
                        </Link>
                        {onLearnMore && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onLearnMore();
                                }}
                                className={styles.learnMoreBtn}
                            >
                                Learn More
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
