# Geetanshu Patil | Portfolio

A modern, responsive developer portfolio built with **React**, **Vite** and **Tailwind CSS**. It features a dark/light theme, a floating navigation bar with active-section highlighting, a project showcase, and a working contact form.

**Live site:** `https://your-portfolio-link-here`

<!-- Add a screenshot after deploying:
![Portfolio preview](./screenshot.png)
-->

## Features

- Dark and light theme with a toggle (your choice is saved in the browser)
- Fully responsive layout with a mobile hamburger menu
- Floating navbar that highlights the section you are viewing
- Smooth scrolling between sections
- Skills grouped by Frontend, Backend, and Database & Tools
- Project showcase with live demo and source code links
- Contact form powered by EmailJS, with sending, success and error states
- Downloadable resume
- Optimized WebP images and lazy loading
- SEO meta tags and keyboard-friendly focus states
- Respects the `prefers-reduced-motion` setting

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| Icons | React Icons |
| Email | EmailJS (`@emailjs/browser`) |
| Linting | ESLint |

## Projects Featured

- **Gaming Gear E-Commerce Website:** a responsive store with product listing, search, filtering, cart, wishlist, authentication UI and dark mode. Built with React, Redux Toolkit, Tailwind CSS and React Router.
- **Ecomm React App:** an e-commerce app with authentication, cart management, a checkout flow, protected routes and persistent state.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/GeetanshuPatil/Portfolio.git

# Go into the project folder
cd Portfolio

# Install dependencies
npm install
```

### Environment variables

The contact form uses [EmailJS](https://www.emailjs.com/). Create a `.env` file in the project root (you can copy `.env.example`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The EmailJS template should use these variables: `name`, `email` and `message`.

### Run the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
Portfolio/
├── public/
│   ├── favicon.svg
│   └── Resume.pdf
├── src/
│   ├── assets/          # Optimized images (WebP)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.css        # Theme colors and fonts
│   └── main.jsx
├── .env.example
├── index.html
└── package.json
```

## Customization

- **Personal info and links:** edit `Hero.jsx`, `Contact.jsx` and `Footer.jsx`.
- **Skills:** edit the `skillCategories` array in `Skills.jsx`.
- **Projects:** edit the `projectData` array in `Projects.jsx` and add images to `src/assets/`.
- **Theme colors and fonts:** change the variables at the top of `src/index.css`.
- **Resume:** replace `public/Resume.pdf` with your own file.

## Deployment

The project can be deployed to any static host, such as **Cloudflare Pages**, **Vercel** or **Netlify**.

- Build command: `npm run build`
- Output directory: `dist`
- Add the three `VITE_EMAILJS_*` environment variables in your hosting dashboard, otherwise the contact form will not work on the live site.

## Contact

- GitHub: [@GeetanshuPatil](https://github.com/GeetanshuPatil)
- LinkedIn: [Geetanshu Patil](https://www.linkedin.com/in/geetanshu-patil-923637375/)
- Email: geetanshupatil2004@gmail.com

## License

This project is open source and available for learning and inspiration. If you reuse the design, please replace the personal content with your own.
