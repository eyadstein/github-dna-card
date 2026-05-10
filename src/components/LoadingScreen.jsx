import React, { useEffect, useState } from 'react';
import styles from './LoadingScreen.module.css';

export default function LoadingScreen({ username }) {
  const [lines, setLines] = useState([]);

  const messages = [
    'connecting to api.github.com...',
    `fetching profile: ${username}`,
    'scanning repositories...',
    'computing language distribution...',
    'decoding developer DNA...',
    'rendering card...',
  ];

  useEffect(() => {
    setLines([]);
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLines((prev) => [...prev, messages[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 320);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  return (
    <div className={styles.screen}>
      <div className={styles.lines}>
        {lines.map((line, i) => (
          <div key={i} className={styles.line}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
