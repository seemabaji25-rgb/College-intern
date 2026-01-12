"use client";
import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import styles from './admin.module.css';

export default function AdminDashboard() {
    const pendingReviews = [
        { id: 101, student: 'Alex Kumar', date: '2023-10-24', location: '12.9716, 77.5946' },
        { id: 102, student: 'Priya Singh', date: '2023-10-24', location: '12.9352, 77.6245' },
        { id: 103, student: 'Rahul M', date: '2023-10-23', location: '12.9279, 77.6271' },
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>Faculty Dashboard</h1>
                    <p className={styles.subtitle}>Monitor student internship activities</p>
                </div>
                <button className="btn btn-primary">Download All Reports</button>
            </header>

            {/* Stats Cards */}
            <div className={styles.statsGrid}>
                <Card>
                    <div className={styles.statItem}>
                        <h3>Total Students</h3>
                        <span className={styles.statValue}>42</span>
                    </div>
                </Card>
                <Card>
                    <div className={styles.statItem}>
                        <h3>Pending Reviews</h3>
                        <span className={styles.statValue} style={{ color: 'hsl(var(--warning))' }}>15</span>
                    </div>
                </Card>
                <Card>
                    <div className={styles.statItem}>
                        <h3>Flagged Locations</h3>
                        <span className={styles.statValue} style={{ color: 'hsl(var(--danger))' }}>2</span>
                    </div>
                </Card>
            </div>

            <h3 className={styles.sectionTitle}>Pending Approvals</h3>
            <div className={styles.reviewsList}>
                {pendingReviews.map(review => (
                    <Card key={review.id} className={styles.reviewCard}>
                        <div className={styles.reviewRow}>
                            <div className={styles.avatar}>
                                {review.student.charAt(0)}
                            </div>
                            <div className={styles.reviewInfo}>
                                <h4>{review.student}</h4>
                                <p>Log Date: {review.date}</p>
                                <small>📍 {review.location}</small>
                            </div>
                            <div className={styles.reviewActions}>
                                <Link href={`/admin/reports/${review.id}`} className="btn" style={{ fontSize: '0.85rem' }}>
                                    Review Log
                                </Link>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button className={styles.actionBtn} title="Quick Approve">✅</button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
