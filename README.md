# Nwankwere Samuel — Portfolio

My personal developer portfolio, built with **React**, **Vite**, **JavaScript (JSX)** and **plain CSS**.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

Other commands:

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run build`   | Builds the site for production into `dist/`   |
| `npm run preview` | Serves the production build to check it       |
| `npm run lint`    | Checks the code for common mistakes           |

## Project structure

```
src/
├── assets/
│   └── projects/        Project screenshots (.webp)
├── components/          One file per section (Navbar, Hero, Projects, ...)
│   └── Icons.jsx        Small SVG icons used across the site
├── data/                All the text and links: edit these to update content
│   ├── site.js          Name, contact links, profile picture, nav links
│   ├── projects.js      The six projects
│   ├── services.js      Services list
│   └── skills.js        Skill groups and workflow steps
├── hooks/
│   └── useReveal.js     Fade-in-on-scroll effect
├── pages/
│   └── Home.jsx         Puts all the sections together
├── styles/              One CSS file per component
├── App.jsx
├── main.jsx
└── index.css            Colours, fonts, buttons and shared styles
```

**Tip:** most content changes only need edits in `src/data/`. Colours and fonts are
CSS variables at the top of `src/index.css`.

## Common updates

### Add your profile picture

1. Put the photo in `src/assets/` (for example `profile.jpg`). A portrait around
   800 × 1000 px works well.
2. In `src/data/site.js`, uncomment the `import profilePhoto ...` line.
3. Change `profileImage: null` to `profileImage: profilePhoto`.

Until then, the hero shows your initials.

### Replace a project screenshot

Replace the file in `src/assets/projects/` with your own, keeping the same name
(e.g. `leasehouz.webp`). Screenshots look best at a **16:10** ratio
(e.g. 1280 × 800). If your file is a `.png` or `.jpg`, update the matching
`import` line at the top of `src/data/projects.js`.

### Add a GoalPro screenshot or link

In `src/data/projects.js`, find the GoalPro entry:

- Add a screenshot: import it at the top of the file and set `image` to it.
- Add a live link: set `liveUrl` to the URL. The "Visit live site" button appears automatically.
- Add technologies: fill in the `tags` array, e.g. `['React', 'CSS']`.

### Add a new project

Copy one of the objects in the `projects` array in `src/data/projects.js` and change
its values. Use `type: 'professional'`, `'personal'` or `'concept'`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (settings are also in `vercel.json`):
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Every push to the main branch will redeploy the site.
