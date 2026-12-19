# my-portfolio

React 18 + Vite portfolio, deployed to GitHub Pages: https://mikaeru-2540.github.io/my-portfolio/

## Working on multiple machines

Git (GitHub) is the single source of truth. Never copy the folder between machines.

First time on a new machine:

```bash
git clone git@github.com:mikaeru-2540/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

Every session:

```bash
git pull          # before you start
# ...work...
git add -A && git commit -m "describe change"
git push          # when you finish, so the other machine can pull
```

Pushing to `main` redeploys the site automatically (GitHub Actions).
`node_modules`, `dist` and `.DS_Store` are ignored and rebuilt per machine.
