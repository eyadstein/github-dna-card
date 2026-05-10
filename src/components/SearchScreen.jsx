import React, { useState } from 'react';
import styles from './SearchScreen.module.css';

const ASCII = `██████╗ ███╗   ██╗ █████╗ 
██╔══██╗████╗  ██║██╔══██╗
██║  ██║██╔██╗ ██║███████║
██║  ██║██║╚██╗██║██╔══██║
██████╔╝██║ ╚████║██║  ██║
╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝`;

export default function SearchScreen({ onAnalyze, loading, error }) {
  const [username, setUsername] = useState('');

  const handleSubmit = () => {
    if (username.trim()) onAnalyze(username.trim());
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className={styles.screen}>
      <pre className={styles.ascii}>{ASCII}</pre>
      <p className={styles.tagline}>Developer DNA Decoder</p>

      <div className={styles.inputRow}>
        <input
          className={styles.input}
          type="text"
          placeholder="github username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKey}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          className={styles.btn}
          onClick={handleSubmit}
          disabled={loading || !username.trim()}
        >
          {loading ? 'LOADING...' : 'ANALYZE'}
        </button>
      </div>

      {error && <p className={styles.error}>error: {error}</p>}
    </div>
  );
}
