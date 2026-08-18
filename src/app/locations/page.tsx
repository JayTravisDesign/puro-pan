"use client";

import { useState, useEffect } from 'react';
import styles from './page.module.css';

const LOCATIONS = [
    {
        id: 'san-antonio',
        name: 'San Antonio',
        region: 'Texas',
        address: '301 E Houston St',
        city: 'San Antonio, TX 78205',
        hours: 'Tues - Friday',
        inquiryHours: '2pm - 5pm for inquiries',
        coordinates: { lat: 29.4241, lng: -98.4936 },
        status: 'active'
    },
    {
        id: 'panama',
        name: 'Panama City',
        region: 'Panama',
        address: 'Coming Soon',
        city: 'Panama City, Panama',
        hours: 'In Development',
        inquiryHours: '',
        coordinates: { lat: 8.9824, lng: -79.5199 },
        status: 'development'
    }
];

export default function LocationsPage() {
    const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
    const [mapLoaded, setMapLoaded] = useState(false);

    useEffect(() => {
        // Load Mapbox GL JS
        const link = document.createElement('link');
        link.href = 'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css';
        link.rel = 'stylesheet';
        document.head.appendChild(link);

        const script = document.createElement('script');
        script.src = 'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js';
        script.onload = () => setMapLoaded(true);
        document.body.appendChild(script);

        return () => {
            document.head.removeChild(link);
            document.body.removeChild(script);
        };
    }, []);

    useEffect(() => {
        if (!mapLoaded || typeof window === 'undefined') return;

        // @ts-expect-error mapboxgl is injected by the Mapbox script tag
        const mapboxgl = window.mapboxgl;
        const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
        if (!token) {
            console.warn('Missing NEXT_PUBLIC_MAPBOX_TOKEN; skipping map render.');
            return;
        }
        mapboxgl.accessToken = token;

        const map = new mapboxgl.Map({
            container: 'map',
            style: 'mapbox://styles/mapbox/light-v11',
            center: [selectedLocation.coordinates.lng, selectedLocation.coordinates.lat],
            zoom: 13
        });

        // Add marker
        new mapboxgl.Marker({ color: '#B06D44' })
            .setLngLat([selectedLocation.coordinates.lng, selectedLocation.coordinates.lat])
            .addTo(map);

        return () => map.remove();
    }, [mapLoaded, selectedLocation]);

    return (
        <main className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Our Locations</h1>
            </div>

            <div className={styles.content}>
                <div className={styles.sidebar}>
                    <div className={styles.locationsList}>
                        {LOCATIONS.map((location) => (
                            <div
                                key={location.id}
                                className={`${styles.locationCard} ${location.status === 'development' ? styles.development : ''} ${selectedLocation.id === location.id ? styles.active : ''}`}
                                onClick={() => location.status === 'active' && setSelectedLocation(location)}
                            >
                                <h2 className={styles.locationName}>
                                    {location.name}
                                    {location.status === 'development' && (
                                        <span className={styles.devBadge}>In Development</span>
                                    )}
                                </h2>

                                <div className={styles.locationDetails}>
                                    <p>{location.address}</p>
                                    <p>{location.city}</p>
                                    <p className={styles.hours}>{location.hours}</p>
                                    {location.inquiryHours && (
                                        <p className={styles.inquiryHours}>{location.inquiryHours}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.mapContainer}>
                    <div id="map" className={styles.map}></div>
                </div>
            </div>
        </main>
    );
}
