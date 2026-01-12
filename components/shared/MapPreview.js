import React from 'react';
import styles from '../ui/ui.module.css';

export function MapPreview({ lat, lng }) {
    if (!lat || !lng) return null;

    // Using OpenStreetMap static map or similar would be better, but for now 
    // we'll use a simple link to Google Maps and a visual placeholder.
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

    return (
        <div className={styles.mapContainer}>
            <div className={styles.mapPlaceholder}>
                <span>📍 Map View for {lat.toFixed(4)}, {lng.toFixed(4)}</span>
                <small>(Simulated Map Component)</small>
            </div>
            <a href={mapUrl} target="_blank" rel="noreferrer" className={styles.mapLink}>
                Open in Google Maps ↗
            </a>
        </div>
    );
}
