# Personal Portfolio v2

This repository contains the source code for my personal portfolio website, showcasing my skills, projects, and professional journey. It is built with modern web technologies like React and Vite.

## Features

- Presents comprehensive information about my background, technical skills, and project experience.
- Features a curated list of my projects with descriptions and links.
- Supports multiple languages (currently English and Spanish) through `react-i18next` for broader accessibility.
- Designed with responsiveness in mind to ensure optimal viewing on various devices.

## Technologies Used

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- Browser History API for navigation between sections, without a router library
- [react-i18next](https://react.i18next.com/) for internationalization
- CSS for styling
- Icons from [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0), stored in `src/Components/iconPaths.js`
- [Poppins](https://github.com/itfoundry/Poppins) font (OFL 1.1), stored in `src/fonts`

## Getting Started

### Prerequisites

- Node.js (v22 or later)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:Fredy034/personal-portfolio-v2.git
   cd personal-portfolio-v2
   ```
2. Install dependencies:
   ```bash
   npm ci
   ```

### Running the Development Server

```bash
npm run dev
```

This will start the Vite development server, typically available at `http://localhost:5173`.

### Building for Production

```bash
npm run build
```

This command builds the application for production to the `dist` folder.

### Linting

```bash
npm run lint
```

This command runs ESLint to check for code style issues.

### Testing

```bash
npx playwright install --only-shell chromium # only the first time
npm test
```

This command builds the site and checks the main tasks in a real browser: viewing projects, opening the résumé and getting in touch, plus accessibility in both themes. The tests live in `tests`.

## Styles

- `src/tokens.css` holds the colors of both themes, text sizes, corners and shadows. Change them there, not in each section.
- `src/shared.css` holds the parts used by several sections, such as buttons, cards and tags.
- Each section has its own `.module.css` file, so its classes cannot affect other sections.

## Security headers and licenses

- `public/_headers` defines the security headers that Netlify sends. Its Content-Security-Policy only allows the site's own files, so a new external script, font, image or API needs a change there.
- `public/licenses.txt` holds the notices of third-party work included in the site. Update it when a production dependency, the font or the icon set changes.
- Each pull request runs lint, build, tests and `npm audit` (`.github/workflows/ci.yml`).

## Copyright

© 2024-2027 Fredy Quintero. All rights reserved. The code is public for viewing only: you may not copy, modify or distribute the code, texts or images without written permission.

Third-party work included in the site keeps its own license, listed in `public/licenses.txt`. Brand names and logos belong to their owners.
