"use client";

import { useRouter } from 'next/navigation';
import styles from './ProductModal.module.css';

interface ProductModalProps {
    product: {
        id: string;
        name: string;
        description: string;
        price: string;
        ingredients: string[];
        cookTime: string;
        leadTime: string;
    } | null;
    onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
    const router = useRouter();

    if (!product) return null;

    const handleOrder = () => {
        // Navigate to Contact with pre-filled product query
        router.push(`/contact?product=${encodeURIComponent(product.name)}`);
    };

    return (
        <div className={`${styles.overlay} ${styles.visible}`} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>×</button>

                <div className={styles.header}>
                    <h2 className={styles.title}>{product.name}</h2>
                    <div className={styles.price}>{product.price}</div>
                </div>

                <div className={styles.splitContent}>
                    {/* Left: Ingredients & Icons */}
                    <div className={styles.leftCol}>
                        <h3 className={styles.sectionTitle}>Ingredients</h3>
                        <ul className={styles.ingredientList}>
                            {product.ingredients.map((ing, i) => (
                                <li key={i} className={styles.ingredient}>
                                    <span className={styles.bullet}>•</span> {ing}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right: Description & Details */}
                    <div className={styles.rightCol}>
                        <h3 className={styles.sectionTitle}>About this Loaf</h3>
                        <p className={styles.description}>{product.description}</p>
                    </div>
                </div>

                <div className={styles.footerRow}>
                    <div className={styles.metaGroup}>
                        <span className={styles.metaLabel}>Fermentation Time</span>
                        <span className={styles.metaValue}>{product.cookTime}</span>
                    </div>
                    <div className={styles.metaGroup}>
                        <span className={styles.metaLabel}>Order Lead Time</span>
                        <span className={styles.metaValue}>{product.leadTime}</span>
                    </div>

                    <button className={styles.orderBtn} onClick={handleOrder}>
                        Order Now
                    </button>
                </div>
            </div>
        </div>
    );
}
