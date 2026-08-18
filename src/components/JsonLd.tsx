export default function JsonLd() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Bakery",
        "name": "Puro Pan",
        "image": "https://puropan.com/images/Puro_Pan_Logo.png",
        "description": "Artisan sourdough bakery by Douglas Guimaraes. Three ingredients: Organic flour, water, salt.",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "San Antonio",
            "addressRegion": "TX",
            "addressCountry": "US"
        },
        "priceRange": "$$",
        "founder": {
            "@type": "Person",
            "name": "Douglas Guimaraes",
            "jobTitle": "Baker",
            "knowsAbout": ["Sourdough Fermentation", "Artisan Bread"]
        },
        "makesOffer": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Product",
                    "name": "Classic Country Sourdough",
                    "description": "Organic white and whole wheat blend, natural leaven.",
                    "offers": {
                        "@type": "Offer",
                        "price": "12.00",
                        "priceCurrency": "USD"
                    }
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Product",
                    "name": "Seeded Rye",
                    "description": "Rye blend with toasted sesame, flax, and sunflower seeds.",
                    "offers": {
                        "@type": "Offer",
                        "price": "14.00",
                        "priceCurrency": "USD"
                    }
                }
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
