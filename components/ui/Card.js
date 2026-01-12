import React from 'react';
import styles from './ui.module.css';

export function Card({ children, className = '', title, action }) {
    return (
        <div className={`${styles.card} ${className}`}>
            {(title || action) && (
                <div className={styles.cardHeader}>
                    {title && <h3 className={styles.cardTitle}>{title}</h3>}
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className={styles.cardContent}>
                {children}
            </div>
        </div>
    );
}
