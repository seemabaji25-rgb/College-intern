"use client";
import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import styles from './student.module.css';

export default function StudentDashboard() {
    // Mock data - in real app would come from API/Context
    const todaysLog = null; // null means not submitted
    const recentLogs = [
        { id: 1, date: '2023-10-24', status: 'Approved', summary: 'Frontend component structure' },
        { id: 2, date: '2023-10-23', status: 'Approved', summary: 'Project setup and planning' },
        { id: 3, date: '2023-10-22', status: 'Pending', summary: 'Initial research' },
    ];

    return (
        <div className={styles.container}>
            <header className={styles.pageHeader}>
                <div>
                    <h1 className={styles.title}>My Internship</h1>
                    <p className={styles.subtitle}>Track your daily progress and activities</p>
                </div>
                <Link href="/student/log" className="btn btn-primary">
                    + New Daily Log
                </Link>
            </header>

            <div className={styles.grid}>
                {/* Today's Status Card */}
                <Card title="Today's Activity" className={styles.todayCard}>
                    {todaysLog ? (
                        <div className={styles.completedState}>
                            <StatusBadge status="Submitted" />
                            <p>You have submitted today's log.</p>
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>📝</div>
                            <h3>Not Submitted Yet</h3>
                            <p>You haven't logged your activities for today.</p>
                            <Link href="/student/log" className="btn btn-primary">
                                Start Log
                            </Link>
                        </div>
                    )}
                </Card>

                {/* Progress Stats */}
                <Card title="Quick Stats">
                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>12</span>
                            <span className={styles.statLabel}>Days Logged</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>98%</span>
                            <span className={styles.statLabel}>Approval Rate</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>18</span>
                            <span className={styles.statLabel}>Days Left</span>
                        </div>
                    </div>
                </Card>
            </div>

            <h3 className={styles.sectionTitle}>Recent Activity</h3>
            <div className={styles.logsList}>
                {recentLogs.map(log => (
                    <Card key={log.id} className={styles.logCard}>
                        <div className={styles.logRow}>
                            <div className={styles.logDate}>
                                <span className={styles.day}>{new Date(log.date).getDate()}</span>
                                <span className={styles.month}>{new Date(log.date).toLocaleString('default', { month: 'short' })}</span>
                            </div>
                            <div className={styles.logInfo}>
                                <h4>Daily Report</h4>
                                <p>{log.summary}</p>
                            </div>
                            <StatusBadge status={log.status} />
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
