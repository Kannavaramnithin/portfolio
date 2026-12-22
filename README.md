# K. Nithin Portfolio

A responsive React portfolio built with Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Local setup

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages

1. Create a GitHub repository and push this project.
2. In the repository, open **Settings > Pages**.
3. Choose **GitHub Actions** as the source and add a workflow that runs `npm ci` and `npm run build`, then deploys `dist`.
4. If publishing from a repository subpath rather than a custom domain, set Vite's `base` option in `vite.config.js` to `/repository-name/`.

## Vercel

1. Import the GitHub repository at vercel.com/new.
2. Keep **Framework Preset** as Vite.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy.

Profile-specific GitHub and LinkedIn URLs, verified certificate links and an email address should be added in `src/App.jsx` when available.
