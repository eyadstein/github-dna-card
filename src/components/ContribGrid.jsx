import React, { useMemo } from 'react';
import styles from './ContribGrid.module.css';

function generateCells() {
  return Array.from({ length: 182 }, () => {
    const r = Math.random();
    if (r > 0.85) return 4;
    if (r > 0.65) return 3;
    if (r > 0.45) return 2;
    if (r > 0.3)  return 1;
    return 0;
  });
}

export default function ContribGrid() {
  const cells = useMemo(generateCells, []);

  return (
    <div className={styles.section}>
      <div className={styles.label}>contribution activity (approximated)</div>
      <div className={styles.grid}>
        {cells.map((level, i) => (
          <div key={i} className={`${styles.cell} ${level > 0 ? styles[`l${level}`] : ''}`} />
        ))}
      </div>
    </div>
  );
}
