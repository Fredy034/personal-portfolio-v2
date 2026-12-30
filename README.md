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
