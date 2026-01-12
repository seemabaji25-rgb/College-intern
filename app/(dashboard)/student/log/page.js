"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import EXIF from 'exif-js';
import styles from './log.module.css';

export default function DailyLogPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        morningActivity: '',
        afternoonActivity: '',
        learnings: ''
    });
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [location, setLocation] = useState(null);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toDecimal = (number) => {
        return number[0].numerator + number[1].numerator /
            (60 * number[1].denominator) + number[2].numerator / (3600 * number[2].denominator);
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        setError('');
        const objectUrl = URL.createObjectURL(selectedFile);
        setPreviewUrl(objectUrl);
        setFile(selectedFile);

        // Extract EXIF Data
        EXIF.getData(selectedFile, function () {
            const lat = EXIF.getTag(this, "GPSLatitude");
            const long = EXIF.getTag(this, "GPSLongitude");
            const latRef = EXIF.getTag(this, "GPSLatitudeRef");
            const longRef = EXIF.getTag(this, "GPSLongitudeRef");

            if (lat && long && latRef && longRef) {
                const latitude = toDecimal(lat) * (latRef === "N" ? 1 : -1);
                const longitude = toDecimal(long) * (longRef === "E" ? 1 : -1);
                setLocation({ latitude, longitude });
            } else {
                setError("⚠️ Analysis Failed: This photo does not contain GPS location data. Please ensure 'Location Tags' are enabled in your camera settings.");
                setLocation(null);
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !location) {
            setError("Please upload a valid geotagged photo to submit.");
            return;
        }

        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        alert("Daily log submitted successfully!");
        router.push('/student');
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>New Daily Log</h1>
                <p>Record your activities and upload a site photo.</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.grid}>
                    {/* Left Column: Text Inputs */}
                    <div className={styles.textInputs}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Date</label>
                            <input
                                type="date"
                                name="date"
                                required
                                className={styles.input}
                                value={formData.date}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Morning Session</label>
                            <textarea
                                name="morningActivity"
                                required
                                placeholder="Describe your tasks before lunch..."
                                className={styles.textarea}
                                value={formData.morningActivity}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Afternoon Session</label>
                            <textarea
                                name="afternoonActivity"
                                required
                                placeholder="Describe your tasks after lunch..."
                                className={styles.textarea}
                                value={formData.afternoonActivity}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Key Learnings (Optional)</label>
                            <textarea
                                name="learnings"
                                placeholder="What did you learn today?"
                                className={styles.textarea}
                                style={{ minHeight: '80px' }}
                                value={formData.learnings}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    {/* Right Column: Photo Upload */}
                    <div className={styles.uploadSection}>
                        <label className={styles.label}>Site Photo (Geotag Required)</label>

                        <div className={`${styles.uploadBox} ${error ? styles.errorBox : ''} ${location ? styles.successBox : ''}`}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className={styles.fileInput}
                                id="photo-upload"
                            />

                            {!previewUrl ? (
                                <label htmlFor="photo-upload" className={styles.uploadPlaceholder}>
                                    <div className={styles.icon}>📸</div>
                                    <span>Click to upload photo</span>
                                    <span className={styles.hint}>JPG/PNG with GPS data</span>
                                </label>
                            ) : (
                                <div className={styles.previewContainer}>
                                    <img src={previewUrl} alt="Preview" className={styles.previewImage} />
                                    <label htmlFor="photo-upload" className={styles.changePhotoBtn}>Change Photo</label>
                                </div>
                            )}
                        </div>

                        {location && (
                            <div className={styles.locationBadge}>
                                <span>📍 Location Verified</span>
                                <small>{location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}</small>
                            </div>
                        )}

                        {error && (
                            <div className={styles.errorMessage}>
                                {error}
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.actions}>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="btn"
                        style={{ border: '1px solid var(--border)' }}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting || !!error || !location}
                        className="btn btn-primary"
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Log'}
                    </button>
                </div>
            </form>
        </div>
    );
}
