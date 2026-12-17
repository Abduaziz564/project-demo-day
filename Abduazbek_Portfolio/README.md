# Abduazbek Portfolio

A responsive multilingual React portfolio with Uzbek, English and Russian language support.

## Requirements
- Node.js 18 or newer
- npm

## Install and run
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Features
- Responsive beige, ivory and champagne-gold design
- Uzbek / English / Russian language switcher (saved in localStorage)
- Interactive project filters and project detail modal
- Tech Stack and AI Toolkit sections
- Contact form with required-field validation; prepares an email in the visitor's email app
- GitHub and Telegram links

## Customize
- Edit translations in `src/App.jsx` inside the `copy` object.
- Edit project information in the `projects` array in `src/App.jsx`.
- Update contact links in `src/App.jsx`.

The contact form currently uses `mailto:` and does not send messages through a server. Connect a backend or email service to enable direct submissions.
