"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MapPreview } from '@/components/shared/MapPreview';
import styles from './report.module.css';

export default function ReportReviewPage({ params }) {
    const router = useRouter();
    const [comment, setComment] = useState('');

    // Mock Data
    const report = {
        id: params.id,
        student: 'Alex Kumar',
        date: '2023-10-24',
        status: 'Pending',
        morningActivity: 'Deployed the initial Auth0 implementation. Encountered issues with callback URLs but resolved them by checking dashboard settings.',
        afternoonActivity: 'Started working on the user profile schema. Discussed requirements with the senior dev.',
        learnings: 'Learned about Next.js Middleware for route protection.',
        location: { lat: 12.9716, lng: 77.5946 },
        imageUrl: null // In real app would be a URL
    };

    const handleAction = (action) => {
        // Simulate API call
        alert(`Report ${action} successfully!`);
        router.push('/admin');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={() => router.back()} className={styles.backBtn}>← Back</button>
                <div className={styles.headerContent}>
                    <div>
                        <h1>Daily Log Review</h1>
                        <p className={styles.subtitle}>ID: #{report.id} • Submitted on {report.date}</p>
                    </div>
                    <StatusBadge status={report.status} />
                </div>
            </header>

            <div className={styles.grid}>
                <div className={styles.mainCol}>
                    <Card title="Student Activities">
                        <div className={styles.section}>
                            <h4>Student</h4>
                            <p className={styles.studentName}>{report.student}</p>
                        </div>

                        <div className={styles.section}>
                            <h4>Morning Session</h4>
                            <div className={styles.activityBox}>{report.morningActivity}</div>
                        </div>

                        <div className={styles.section}>
                            <h4>Afternoon Session</h4>
                            <div className={styles.activityBox}>{report.afternoonActivity}</div>
                        </div>

                        {report.learnings && (
                            <div className={styles.section}>
                                <h4>Key Learnings</h4>
                                <div className={styles.activityBox}>{report.learnings}</div>
                            </div>
                        )}
                    </Card>
                </div>

                <div className={styles.sideCol}>
                    <Card title="Verification">
                        <div className={styles.imageSection}>
                            <div className={styles.imagePlaceholder}>
                                <span>📸 Site Photo</span>
                            </div>
                        </div>

                        <MapPreview lat={report.location.lat} lng={report.location.lng} />

                        <div className={styles.locationMeta}>
                            <span>GPS Accuracy: ±15m</span>
                            <span>Time: 10:45 AM</span>
                        </div>
                    </Card>

                    <Card title="Faculty Action" className={styles.actionCard}>
                        <textarea
                            className={styles.commentBox}
                            placeholder="Add comments for student..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                        <div className={styles.actionButtons}>
                            <button
                                onClick={() => handleAction('Rejected')}
                                className={`${styles.btn} ${styles.btnReject}`}
                            >
                                Reject
                            </button>
                            <button
                                onClick={() => handleAction('Approved')}
                                className={`${styles.btn} ${styles.btnApprove}`}
                            >
                                Approve
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
