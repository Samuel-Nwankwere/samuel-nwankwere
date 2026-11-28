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
├── components/          One file per section (Navbar, Hero, Projects, Process, ...)
│   ├── ContactForm.jsx  The project enquiry form
│   ├── ThemeToggle.jsx  Dark / light mode button
│   └── Icons.jsx        Small SVG icons used across the site
├── data/                All the text and links: edit these to update content
│   ├── site.js          Name, contact links, profile picture, nav links
│   ├── projects.js      The six projects
│   ├── services.js      Services list
│   ├── process.js       The 4 "How I work" steps
│   └── skills.js        Skill groups and workflow steps
├── hooks/
│   ├── useReveal.js     Fade-in-on-scroll effect
│   └── useTheme.js      Remembers dark / light mode
├── pages/
│   └── Home.jsx         Puts all the sections together
├── styles/              One CSS file per component
├── App.jsx
├── main.jsx
└── index.css            Colours, fonts, buttons and shared styles

api/
└── contact.js           Server function that emails form submissions (runs on Vercel)
shared/
└── enquiry.js           Form options + validation, used by the form AND the server
.env.example             Template for the email settings (no real secrets)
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

### Add your WhatsApp number

In `src/data/site.js`, set `whatsapp` and `whatsappDisplay`. WhatsApp then appears
in the Contact section automatically. Leave `whatsapp: null` to hide it.

## Contact form setup (email delivery)

The enquiry form sends each submission to `api/contact.js`, a small server function
that runs on Vercel. It emails the enquiry to you using [Resend](https://resend.com).
Your Resend API key is stored as an environment variable on the server, so it is
**never** included in the website code that visitors download.

### 1. Create a Resend account and API key

1. Sign up at [resend.com](https://resend.com) using **samuelnwankwere@gmail.com**
   (the free plan is enough for a portfolio).
2. Go to **API Keys → Create API Key**. Give it a name like `portfolio`, choose
   **Sending access**, and copy the key (it starts with `re_`). You only see it once.

> **Important:** until you verify your own domain in Resend, emails can only be sent
> **from** `onboarding@resend.dev` and only **to** the email address you signed up with.
> That's why you should sign up with the Gmail address you want enquiries delivered to.

### 2. Add the settings to Vercel

In your Vercel project, open **Settings → Environment Variables** and add:

| Name                 | Value                                         |
| -------------------- | --------------------------------------------- |
| `RESEND_API_KEY`     | your key from step 1 (`re_...`)               |
| `CONTACT_TO_EMAIL`   | `samuelnwankwere@gmail.com`                   |
| `CONTACT_FROM_EMAIL` | `Portfolio Enquiries <onboarding@resend.dev>` |

Then **redeploy** (Deployments → ⋯ → Redeploy). Environment variables only take
effect on a new deployment.

### 3. Test it

Open your live site, send a test enquiry, and check your Gmail inbox (and the
Spam folder the first time; mark it "Not spam" if needed). Pressing **Reply** in
Gmail replies directly to the person who filled in the form.

If the form shows an error, check **Vercel → your project → Logs**: the function
logs the exact reason (for example, a wrong API key).

### Testing the form on your computer

1. Copy `.env.example` to a new file called `.env`.
2. Put your real Resend API key in `.env`.
3. Run `npm run dev` and submit the form.

`.env` is listed in `.gitignore`, so it is never committed to GitHub. Never share
or commit your API key.

### Optional: use your own domain later

If you buy a domain (e.g. `nwankweresamuel.com`), verify it in Resend under
**Domains**, then change `CONTACT_FROM_EMAIL` to something like
`Portfolio <hello@nwankweresamuel.com>`. Emails will look more professional and
are less likely to land in spam.

### Spam protection

The form includes a hidden "honeypot" field that real visitors never see. Bots
that fill it in are quietly ignored, and no email is sent.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (settings are also in `vercel.json`):
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add the contact form environment variables (see **Contact form setup** above).
5. Click **Deploy**. Every push to the main branch will redeploy the site.
