# Nwankwere Samuel — Developer Portfolio

Personal portfolio showcasing my work, projects, technical skills and approach to web development.

Built with React, Vite, JavaScript and CSS.

## Overview

The portfolio features selected projects, services, technical capabilities, a development process overview and a project enquiry form.

## Tech Stack

- **Frontend:** React, JavaScript, CSS
- **Build Tool:** Vite
- **Deployment:** Vercel
- **Email Service:** Resend
- **Version Control:** Git and GitHub

## Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run code checks |

## Project Structure

```text
src/
├── assets/
├── components/
├── data/
├── hooks/
├── pages/
├── styles/
├── App.jsx
├── main.jsx
└── index.css

api/
└── contact.js

shared/
└── enquiry.js

.env.example
```

## Configuration

The project enquiry form uses a Vercel serverless function and Resend for email delivery.

Configure the following environment variables in your deployment environment:

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Destination email address |
| `CONTACT_FROM_EMAIL` | Verified sender address |

For local development, create a `.env` file using `.env.example` as a reference.

Never commit private credentials or API keys to the repository.

## Deployment

The portfolio is configured for deployment on [Vercel](https://vercel.com).

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

Vercel handles production builds and subsequent deployments from the connected GitHub repository.

## Contact

**Nwankwere Samuel**

- Email: samuelnwankwere@gmail.com
- [LinkedIn](https://www.linkedin.com/in/nwankwere-samuel-a573a537a/)
- [GitHub](https://github.com/Samuel-Nwankwere)
