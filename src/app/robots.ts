import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/api/', // Block API routes
        },
        sitemap: 'https://puropan.com/sitemap.xml',
    };
}
