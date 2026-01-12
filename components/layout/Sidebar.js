"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import styles from './Sidebar.module.css';

export default function Sidebar({ user }) {
    const pathname = usePathname();
    const { logout } = useAuth();

    const studentLinks = [
        { name: 'Dashboard', path: '/student' },
        { name: 'Internship Details', path: '/student/details' },
        { name: 'New Daily Log', path: '/student/log' },
    ];

    const adminLinks = [
        { name: 'Overview', path: '/admin' },
        { name: 'Student Reports', path: '/admin/reports' },
    ];

    const links = user.role === 'student' ? studentLinks : adminLinks;

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <h3>InternTracker</h3>
            </div>

            <nav className={styles.nav}>
                {links.map((link) => (
                    <Link
                        key={link.path}
                        href={link.path}
                        className={`${styles.navLink} ${pathname === link.path ? styles.active : ''}`}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            <div className={styles.footer}>
                <button onClick={logout} className={styles.logoutBtn}>
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
