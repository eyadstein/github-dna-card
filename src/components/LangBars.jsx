import React from 'react';
import styles from './LangBars.module.css';
import { LANG_COLORS } from '../constants';

export default function LangBars({ langs }) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionLabel}>language distribution</div>
      <div className={styles.bars}>
        {langs.map(({ l, pct }) => (
          <div key={l} className={styles.row}>
            <div className={styles.name}>{l}</div>
            <div className={styles.track}>
              <div
                className={styles.fill}
                style={{
                  width: `${pct}%`,
                  background: LANG_COLORS[l] || '#8b949e',
                }}
              />
            </div>
            <div className={styles.pct}>{pct}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
