import React, { useState } from 'react';
import SearchScreen from './components/SearchScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultScreen from './components/ResultScreen';
import { getDnaType } from './constants';

const SCREENS = { SEARCH: 'search', LOADING: 'loading', RESULT: 'result' };

export default function App() {
  const [screen, setScreen] = useState(SCREENS.SEARCH);
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [resultData, setResultData] = useState(null);

  async function handleAnalyze(uname) {
    setUsername(uname);
    setError('');
    setScreen(SCREENS.LOADING);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${uname}`),
        fetch(`https://api.github.com/users/${uname}/repos?per_page=100&sort=pushed`),
      ]);

      if (!userRes.ok) {
        throw new Error(
          userRes.status === 404
            ? `User "${uname}" not found`
            : `GitHub API error (${userRes.status}) — try again`
        );
      }

      const user = await userRes.json();
      const repos = await reposRes.json();

      // Tally languages across repos
      const langCount = {};
      repos.forEach((r) => {
        if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
      });
      const total = Object.values(langCount).reduce((a, b) => a + b, 0) || 1;
      const topLangs = Object.entries(langCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([l, count]) => ({ l, pct: Math.round((count / total) * 100) }));

      const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
      const dna = getDnaType(user.public_repos);

      setResultData({ user, topLangs, totalStars, dna });

      // Small delay so the loading animation feels complete
      setTimeout(() => setScreen(SCREENS.RESULT), 400);
    } catch (err) {
      setError(err.message);
      setScreen(SCREENS.SEARCH);
    }
  }

  function handleBack() {
    setScreen(SCREENS.SEARCH);
    setResultData(null);
    setError('');
  }

  return (
    <>
      {screen === SCREENS.SEARCH && (
        <SearchScreen
          onAnalyze={handleAnalyze}
          loading={false}
          error={error}
        />
      )}
      {screen === SCREENS.LOADING && <LoadingScreen username={username} />}
      {screen === SCREENS.RESULT && resultData && (
        <ResultScreen data={resultData} onBack={handleBack} />
      )}
    </>
  );
}
