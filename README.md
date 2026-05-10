# GitHub Developer DNA Card

> Decode your developer identity — built with React + GitHub API.

> The link: https://eyadstein.github.io/github-dna-card

## ⚡ Quick Start

```bash
npm install
npm start
```

Opens at `http://localhost:3000`. Enter any GitHub username and hit Analyze.

## 🚀 Deploy to GitHub Pages

1. In `package.json`, replace `YOUR_USERNAME` with your GitHub username:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/github-dna-card"
   ```

2. Push the project to a GitHub repo named `github-dna-card`.

3. Run:
   ```bash
   npm run deploy
   ```

That's it. Live at `https://YOUR_USERNAME.github.io/github-dna-card` in ~60 seconds.

## 📁 Structure

```
src/
├── App.jsx                  # Main state + API logic
├── constants.js             # Language colors, DNA types
├── index.js / index.css     # Entry point + global styles
└── components/
    ├── SearchScreen.jsx      # Username input
    ├── LoadingScreen.jsx     # Animated terminal log
    ├── ResultScreen.jsx      # Full profile card
    ├── StatGrid.jsx          # Repos / Stars / Followers
    ├── LangBars.jsx          # Language distribution bars
    └── ContribGrid.jsx       # Contribution heatmap
```

## 🔑 GitHub API Rate Limits

The app uses the unauthenticated GitHub API (60 req/hour per IP).  
To increase limits, add a personal access token:

```js
// In App.jsx, add this header to both fetch calls:
headers: { Authorization: `token YOUR_GITHUB_TOKEN` }
```
