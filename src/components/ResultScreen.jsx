import React from 'react';
import styles from './ResultScreen.module.css';
import StatGrid from './StatGrid';
import LangBars from './LangBars';
import ContribGrid from './ContribGrid';
import { LANG_COLORS, fmtNum } from '../constants';

export default function ResultScreen({ data, onBack }) {
  const { user, topLangs, totalStars, dna } = data;
  const primary = topLangs[0]?.l || 'Unknown';

  const traits = [
    { label: `${fmtNum(totalStars)} total stars earned`, color: '#e3b341' },
    { label: `${user.public_repos} public repositories`, color: '#39d353' },
    { label: `${primary} is primary language`, color: LANG_COLORS[primary] || '#8b949e' },
    { label: `${user.followers} developers follow you`, color: '#58a6ff' },
  ];

  return (
    <div className={styles.screen}>

      <div className={styles.topBar}>
        <span className={styles.sectionLabel}>profile decoded</span>
        <button className={styles.backBtn} onClick={onBack}>← new search</button>
      </div>

      {/* Profile header */}
      <div className={styles.profileHeader}>
        <img className={styles.avatar} src={user.avatar_url} alt={user.login} />
        <div>
          <div className={styles.userName}>{user.name || user.login}</div>
          <div className={styles.userHandle}>@{user.login}</div>
          <div className={styles.badgeRow}>
            <span className={`${styles.badge} ${styles.badgeGreen}`}>{dna.name}</span>
            {user.location && (
              <span className={`${styles.badge} ${styles.badgeBlue}`}>{user.location}</span>
            )}
            {user.company && (
              <span className={`${styles.badge} ${styles.badgePurple}`}>
                {user.company.replace('@', '')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <StatGrid
        repos={user.public_repos}
        followers={user.followers}
        stars={totalStars}
        following={user.following}
      />

      {/* Languages */}
      <LangBars langs={topLangs} />

      {/* DNA + Traits */}
      <div className={styles.bottomGrid}>
        <div className={styles.panel}>
          <div className={styles.sectionLabel}>developer DNA</div>
          <div className={styles.dnaName} style={{ color: dna.color }}>{dna.name}</div>
          <div className={styles.dnaDesc}>{dna.desc}</div>
        </div>

        <div className={styles.panel}>
          <div className={styles.sectionLabel}>traits</div>
          <div className={styles.traitList}>
            {traits.map((t) => (
              <div key={t.label} className={styles.trait}>
                <div className={styles.traitDot} style={{ background: t.color }} />
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contribution heatmap */}
      <ContribGrid />

      {/* Bio */}
      {user.bio && <p className={styles.bio}>"{user.bio}"</p>}
    </div>
  );
}
