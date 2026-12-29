<a id="readme-top"></a>

<br />
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#knot">Knot</a>
      <ul>
        <li><a href="#overview">Overview</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#running-the-project">Running the Project</a></li>
      </ul>
    </li>
    <li><a href="#ui-customization">UI Customization</a></li>
    <li><a href="#git-hooks-and-formatting">Git Hooks and Formatting</a></li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#available-scripts">Available Scripts</a></li>
    <li><a href="#inspirations-and-credits">Inspirations and Credits</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

---

## Knot

A **budget control** app to track and manage personal expenses.

### Overview

Knot helps a person see where their money goes, plan a monthly budget and follow savings goals. It is under development.

Planned modules:

- **Dashboard**: balance, monthly income, expenses and latest transactions.
- **Budget**: monthly planning by category.
- **Investment**: tracking of investments.
- **Goals**: savings targets and progress.
- **Analysis**: charts for income and expenses over time.
- **Settings**: profile and preferences.

### Features

- **TypeScript**: for type safety and improved developer experience
- **TanStack Router**: file-based routing with full type safety
- **Tailwind CSS**: utility-first CSS for rapid UI development
- **Shared UI package**: shadcn/ui primitives live in `packages/ui`
- **Biome**: linting and formatting
- **Turborepo**: optimized monorepo build system

---

### Built With

[![React][React.js]][React-url]
[![TypeScript][TypeScript]][TypeScript-url]
[![TanStack Router][TanStack]][TanStack-url]
[![Tailwind CSS][Tailwindcss]][Tailwind-url]
[![Turborepo][Turborepo]][Turborepo-url]

The back end is planned with **NestJS**, **Prisma** and **PostgreSQL**.

---

## Getting Started

To get a local copy of this project up and running, follow these simple steps.

### Prerequisites

Before you begin, make sure you have the following tools installed on your machine:

* **Git**: for cloning the repository.
* **Node.js**: includes npm, which is necessary for running JavaScript projects.
* **pnpm**: a fast, disk space efficient package manager.

It's also recommended to use a code editor like [VSCode](https://code.visualstudio.com/) for a better development experience.

### Running the Project

1.  **Clone this repository:**
    ```bash
    git clone https://github.com/Batsy13/Knot.git
    ```
2.  **Navigate to the project folder:**
    ```bash
    cd Knot
    ```
3.  **Install the dependencies:**
    ```bash
    pnpm install
    ```
4.  **Run the application in development mode:**
    ```bash
    pnpm run dev
    ```

Open [http://localhost:3001](http://localhost:3001) in your browser to see the web application.

---

## UI Customization

React web apps in this stack share shadcn/ui primitives through `packages/ui`.

- Change design tokens and global styles in `packages/ui/src/styles/globals.css`
- Update shared primitives in `packages/ui/src/components/*`
- Adjust shadcn aliases or style config in `packages/ui/components.json` and `apps/web/components.json`

### Add more shared components

Run this from the project root to add more primitives to the shared UI package:

```bash
npx shadcn@latest add accordion dialog popover sheet table -c packages/ui
```

Import shared components like this:

```tsx
import { Button } from "@Knot/ui/components/button";
```

### Add app-specific blocks

If you want to add app-specific blocks instead of shared primitives, run the shadcn CLI from `apps/web`.

---

## Git Hooks and Formatting

- Run checks: `pnpm run check`

---

## Project Structure

```
Knot/
├── apps/
|   └── server/         # Backend application (NestJs + Prisma + PostgreSQL)
│   └── web/         # Frontend application (React + TanStack Router)
└── packages/
    └── ui/          # Shared shadcn/ui components and styles
```

---

## Available Scripts

- `pnpm run dev`: Start all applications in development mode
- `pnpm run build`: Build all applications
- `pnpm run dev:web`: Start only the web application
- `pnpm run check-types`: Check TypeScript types across all apps
- `pnpm format`: Run Biome formatting
- `pnpm run check`: Run Biome formatting and linting

---

## Inspirations and Credits

My sincere thanks and credits go to:

* **[Better-T-Stack][BetterTStack-url]**: the TypeScript stack used to create this project.
* **[Shadcn/ui][Shadcn-url]**: the source of the shared UI primitives.

---

## Contact

Feel free to connect with us!

* **LinkedIn**: [@Pedro Costa](https://www.linkedin.com/in/pedro-costa-b189262b3/)
* **Project Link**: [Knot on GitHub](https://github.com/Batsy13/knot)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[TanStack]: https://img.shields.io/badge/TanStack_Router-000000?style=for-the-badge&logo=reactrouter&logoColor=white
[TanStack-url]: https://tanstack.com/router
[Tailwindcss]: https://img.shields.io/badge/Tailwind_CSS-grey?style=for-the-badge&logo=tailwind-css&logoColor=38B2AC
[Tailwind-url]: https://tailwindcss.com/
[Turborepo]: https://img.shields.io/badge/Turborepo-EF4444?style=for-the-badge&logo=turborepo&logoColor=white
[Turborepo-url]: https://turborepo.com/
[BetterTStack-url]: https://github.com/AmanVarshney01/create-better-t-stack
[Shadcn-url]: https://ui.shadcn.com
