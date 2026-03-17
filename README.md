# NextStack

A high-end, production-ready SaaS template built with a modern web stack, featuring a premium dark/light mode UI, enterprise-grade authentication, and robust database integration. Built with React (Vite), Framer Motion, Shadcn UI, and Prisma to deliver an immersive, world-class software experience.

---

## Overview

NextStack is a comprehensive SaaS foundation designed for developers who want to skip the boilerplate and start building core features immediately. It integrates industry-leading tools like Kinde Auth for security, Prisma & MongoDB for scalable data management, and Framer Motion for premium visual interactions.

The site is designed with a "Developer-First" philosophy, prioritizing type safety, performance, and clean architecture from the database to the frontend.

---

## Key Features

- **Enterprise Authentication**: Seamless integration with Kinde Auth, providing social logins and secure passwordless entry out of the box.
- **Full-Stack Data Management**: Unified schema and type-safe database queries via Prisma ORM connected to MongoDB Atlas.
- **Premium UI/UX**: A stunning, responsive interface built with Tailwind CSS and Shadcn UI, optimized for both functionality and aesthetic appeal.
- **Advanced Motion Design**: Fluid interactions, stagger animations, and section transitions powered by Framer Motion.
- **Interactive Dashboard Mockup**: A live preview of a SaaS dashboard, demonstrating real-world analytics, user management, and billing interfaces.
- **Production-Ready Base**: Optimized build process with Vite, full TypeScript support, and a scalable Express backend architecture.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Languages** | ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black) ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) |
| **Frontend** | ![Vite](https://img.shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white) ![Framer Motion](https://img.shields.io/badge/Framer-0055FF?style=for-the-badge&logo=framer&logoColor=white) |
| **Backend & DB** | ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white) |
| **Tools** | ![Lucide](https://img.shields.io/badge/Lucide_Icons-black?style=for-the-badge&logo=lucide) ![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white) ![Kinde](https://img.shields.io/badge/Kinde_Auth-black?style=for-the-badge) |

---

## Getting Started

First, install the dependencies:

```bash
npm install
```

Configure your environment variables in `.env`:
- `DATABASE_URL`: Your MongoDB connection string.
- `KINDE_SITE_URL`, `KINDE_ISSUER_URL`, etc.: Your Kinde Auth credentials.

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## Project Structure

- `src/App.tsx`: The main landing page and dashboard application logic.
- `src/components/ui`: A library of reusable UI components built with Shadcn UI.
- `prisma/schema.prisma`: The unified data schema for Prisma and MongoDB.
- `server.ts`: Express backend handling API routes and Vite development server integration.
- `src/providers.tsx`: Global context providers for authentication and themes.

---

Developed with a focus on visual excellence and developer productivity.
