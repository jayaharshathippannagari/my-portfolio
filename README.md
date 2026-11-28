# Java Backend Developer Portfolio

A responsive React portfolio built with Vite, plain CSS, and reusable data-driven sections.

## Run locally

Requirements: Node.js 18 or later and npm.

```bash
npm install
npm run dev
```

Open the local address printed in your terminal. For a production build, use `npm run build`; use `npm run preview` to preview that build locally.

## Personalize

- Update `src/data.js` with verified contact details, skills, experience, education, certifications, and project information. Contact links are shown only when configured.
- Add your original professional photograph as `public/images/profile.jpg`; the portfolio uses that path and shows a designed fallback until the image is present.
- Add a resume PDF under `public/` and set `profile.resume` to its public path (for example, `/resume.pdf`) to enable the download links.
- The contact form opens the visitor's email application with the message filled in; set `profile.email` in `src/data.js` to enable it.
- Customize colors, spacing, and responsive styles in `src/styles.css`.

No deployment configuration or credentials are required for local development.
