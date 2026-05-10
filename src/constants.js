export const LANG_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#dea584',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  PHP: '#4F5D95',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Dart: '#00B4AB',
  Vue: '#41b883',
  'Jupyter Notebook': '#DA5B0B',
  R: '#198ce7',
  Scala: '#c22d40',
};

export const DNA_TYPES = [
  {
    name: 'The Architect',
    color: '#a371f7',
    test: (repos) => repos >= 15,
    desc: 'You build systems, not just code. High repo count, diverse languages — you think in layers and ship at scale.',
  },
  {
    name: 'The Specialist',
    color: '#58a6ff',
    test: (repos) => repos >= 5,
    desc: 'Deep expertise in one domain. You know your stack inside-out and it shows in every commit.',
  },
  {
    name: 'The Explorer',
    color: '#39d353',
    test: () => true,
    desc: 'Always learning something new. Forks, experiments, varied languages — curiosity is your engine.',
  },
];

export function getDnaType(repoCount) {
  return DNA_TYPES.find((d) => d.test(repoCount));
}

export function fmtNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return String(n);
}
