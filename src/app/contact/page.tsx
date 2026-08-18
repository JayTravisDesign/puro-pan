"use client";

import { useMemo, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './page.module.css';

const PRODUCTS = [
    { id: 'country', name: 'Classic Country', price: 12 },
    { id: 'seed', name: 'Seeded Rye', price: 14 },
    { id: 'olive', name: 'Olive & Herb', price: 15 }
];

interface OrderItem {
    productId: string;
    quantity: number;
}

function ContactForm() {
    const searchParams = useSearchParams();
    const productPreFill = searchParams.get('product');

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [orderItems, setOrderItems] = useState<OrderItem[]>([{ productId: '', quantity: 1 }]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [additionalNotes, setAdditionalNotes] = useState('');

    const prefillProductId = useMemo(() => {
        if (!productPreFill) return null;
        const product = PRODUCTS.find(p => p.name === productPreFill);
        return product?.id ?? null;
    }, [productPreFill]);

    const effectiveOrderItems = useMemo(() => {
        const hasSelection = orderItems.some(i => i.productId);
        if (hasSelection) return orderItems;
        if (prefillProductId) return [{ productId: prefillProductId, quantity: 1 }];
        return orderItems;
    }, [orderItems, prefillProductId]);

    const addOrderItem = () => {
        setOrderItems([...effectiveOrderItems, { productId: '', quantity: 1 }]);
    };

    const removeOrderItem = (index: number) => {
        setOrderItems(effectiveOrderItems.filter((_, i) => i !== index));
    };

    const updateOrderItem = (index: number, field: 'productId' | 'quantity', value: string | number) => {
        const updated = [...effectiveOrderItems];
        updated[index] = { ...updated[index], [field]: value };
        setOrderItems(updated);
    };

    const calculateTotal = () => {
        return effectiveOrderItems.reduce((total, item) => {
            const product = PRODUCTS.find(p => p.id === item.productId);
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
    };

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('loading');

        const orderDetails = effectiveOrderItems
            .filter(item => item.productId)
            .map(item => {
                const product = PRODUCTS.find(p => p.id === item.productId);
                return `${item.quantity}x ${product?.name} ($${product?.price})`;
            })
            .join('\n');

        const total = calculateTotal();
        const message = `ORDER REQUEST:\n\n${orderDetails}\n\nEstimated Total: $${total}\n\n${additionalNotes ? `Additional Notes:\n${additionalNotes}` : ''}`;

        const data = { name, email, phone, message };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                setStatus('success');
                setOrderItems([{ productId: '', quantity: 1 }]);
                setName('');
                setEmail('');
                setPhone('');
                setAdditionalNotes('');
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    }

    return (
        <main className={styles.container}>
            <div className={styles.splitLayout}>
                <div className={styles.infoSide}>
                    <h1 className={styles.title}>Inquire</h1>
                    <p className={styles.text}>
                        We bake in small batches to ensure quality.
                        Each loaf is made to order with a lead time of 2-3 days.
                    </p>

                    <div className={styles.contactDetails}>
                        <div className={styles.hoursSection}>
                            <h3 className={styles.hoursTitle}>Baking & Inquiry Hours</h3>
                            <div className={styles.hourRow}>
                                <span className={styles.day}>Tuesday – Friday</span>
                                <span className={styles.time}>8:00am – 4:00pm</span>
                            </div>
                            <div className={styles.hourRow}>
                                <span className={styles.day}>Saturday</span>
                                <span className={styles.time}>9:00am – 2:00pm</span>
                            </div>
                            <div className={styles.hourRow}>
                                <span className={styles.day}>Sunday – Monday</span>
                                <span className={styles.time}>Closed for Fermentation</span>
                            </div>
                        </div>
                        <p className={styles.location}>San Antonio, Texas</p>
                        <p className={styles.note}>Bringing sourdough culture to Texas</p>
                    </div>
                </div>

                <div className={styles.formSide}>
                    {status === 'success' ? (
                        <div className={styles.successMessage}>
                            <h3 className={styles.successTitle}>Request Sent</h3>
                            <p className={styles.successText}>Thank you. We will be in touch soon.</p>
                        </div>
                    ) : (
                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.formGroup}>
                                <label htmlFor="name" className={styles.label}>Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={styles.input}
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="email" className={styles.label}>Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={styles.input}
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="phone" className={styles.label}>Phone (Optional)</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.orderSection}>
                                <label className={styles.label}>Your Order</label>

                                {effectiveOrderItems.map((item, index) => (
                                    <div key={index} className={styles.orderRow}>
                                        <select
                                            value={item.productId}
                                            onChange={(e) => updateOrderItem(index, 'productId', e.target.value)}
                                            className={styles.select}
                                            required
                                        >
                                            <option value="">Select a loaf...</option>
                                            {PRODUCTS.map(p => (
                                                <option key={p.id} value={p.id}>{p.name} (${p.price})</option>
                                            ))}
                                        </select>

                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            onChange={(e) => updateOrderItem(index, 'quantity', parseInt(e.target.value))}
                                            className={styles.quantityInput}
                                        />

                                        {effectiveOrderItems.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeOrderItem(index)}
                                                className={styles.removeBtn}
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={addOrderItem}
                                    className={styles.addBtn}
                                >
                                    + Add Another Loaf
                                </button>

                                <div className={styles.totalRow}>
                                    <span className={styles.totalLabel}>Estimated Total:</span>
                                    <span className={styles.totalAmount}>${calculateTotal()}</span>
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="notes" className={styles.label}>Additional Notes (Optional)</label>
                                <textarea
                                    id="notes"
                                    value={additionalNotes}
                                    onChange={(e) => setAdditionalNotes(e.target.value)}
                                    className={styles.textarea}
                                    placeholder="Special requests, delivery preferences, etc."
                                ></textarea>
                            </div>

                            <button type="submit" className={styles.submitBtn} disabled={status === 'loading'}>
                                {status === 'loading' ? 'Sending...' : 'Submit Inquiry'}
                            </button>

                            {status === 'error' && (
                                <p className={styles.errorText}>
                                    Unable to send. Please ensure your .env.local file is configured with EMAIL_USER and EMAIL_PASS.
                                </p>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </main>
    );
}

export default function ContactPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ContactForm />
        </Suspense>
    );
}
