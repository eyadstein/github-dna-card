import React from 'react';
import styles from './StatGrid.module.css';
import { fmtNum } from '../constants';

export default function StatGrid({ repos, followers, stars, following }) {
  const stats = [
    { label: 'Repos', value: fmtNum(repos) },
    { label: 'Followers', value: fmtNum(followers) },
    { label: 'Stars', value: fmtNum(stars) },
    { label: 'Following', value: fmtNum(following) },
  ];

  return (
    <div className={styles.grid}>
      {stats.map(({ label, value }) => (
        <div key={label} className={styles.card}>
          <div className={styles.number}>{value}</div>
          <div className={styles.label}>{label}</div>
        </div>
      ))}
    </div>
  );
}
