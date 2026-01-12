"use client";
import React from 'react';
import { useAuth } from '@/lib/AuthContext';
import styles from './login.module.css';

export default function LoginPage() {
    const { login } = useAuth();

    return (
        <div className={styles.container}>
            <div className={styles.loginCard}>
                <div className={styles.header}>
                    <h1>Internship Tracker</h1>
                    <p>Secure login for Students and Faculty</p>
                </div>

                <div className={styles.actions}>
                    <button
                        onClick={() => login('student')}
                        className="btn btn-primary"
                        style={{ width: '100%', marginBottom: '1rem' }}
                    >
                        Login as Student
                    </button>

                    <button
                        onClick={() => login('admin')}
                        className="btn"
                        style={{ width: '100%', border: '1px solid var(--border)' }}
                    >
                        Login as Faculty Admin
                    </button>
                </div>

                <div className={styles.footer}>
                    <p>University Internship Portal &copy; 2026</p>
                </div>
            </div>
        </div>
    );
}
