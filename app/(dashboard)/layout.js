"use client";
import React, { useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import styles from './dashboard.module.css';

export default function DashboardLayout({ children }) {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Basic protection
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            router.push('/login');
        }
    }, [router]);

    if (!user) return null; // Or a loading spinner

    return (
        <div className={styles.dashboardContainer}>
            <Sidebar user={user} />
            <main className={styles.mainContent}>
                <header className={styles.topHeader}>
                    <h2>Welcome back, {user.name}</h2>
                    <div className={styles.profileBadge}>{user.role.toUpperCase()}</div>
                </header>
                <div className={styles.contentScroll}>
                    {children}
                </div>
            </main>
        </div>
    );
}
