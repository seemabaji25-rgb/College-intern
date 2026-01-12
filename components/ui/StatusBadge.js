import React from 'react';
import styles from './ui.module.css';

export function StatusBadge({ status }) {
    const getStatusClass = (s) => {
        switch (s?.toLowerCase()) {
            case 'approved': return styles.badgeSuccess;
            case 'pending': return styles.badgeWarning;
            case 'rejected': return styles.badgeDanger;
            default: return styles.badgeNeutral;
        }
    };

    return (
        <span className={`${styles.badge} ${getStatusClass(status)}`}>
            {status}
        </span>
    );
}
