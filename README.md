# Northbridge Solutions

A responsive one-page corporate website for Northbridge Solutions, a fictional business and technology consulting company. Built as a portfolio project.

## Features

- Responsive layout with a mobile navigation menu
- Sections: Hero, About, Services, Why Choose Us, Contact
- Inquiry form with validation, loading, success and error states
- Inquiries are saved to Google Sheets through Google Apps Script
- WhatsApp floating button with a pre-filled message
- Scroll animations that respect `prefers-reduced-motion`

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS v4
- Lucide React and React Icons
- Google Apps Script and Google Sheets

## Getting Started

```bash
git clone https://github.com/your-username/northbridge-solutions.git
cd northbridge-solutions
npm install
```

Create a `.env.local` file in the project root:

```env
GOOGLE_APPS_SCRIPT_URL=your_google_apps_script_web_app_url
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Inquiry Form

The form sends a `POST` request to `/api/inquiry` with this payload:

```json
{
  "name": "",
  "email": "",
  "company": "",
  "service": "",
  "message": ""
}
```

The API route validates the required fields and forwards the data to the Google Apps Script web app, which appends it to a Google Sheet. The script must return `{ "success": true }` on success.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm run start` | Run production build     |
| `npm run lint`  | Run ESLint               |
