# Local Diner

A simple restaurant website built with **Next.js**, **Tailwind CSS**, and **Prisma**, showcasing featured dishes, an about section, and contact information with a map.

---

## Project Structure

```
local-diner/
├─ app/                  # Next.js pages and sections
│  ├─ about/             # About page
│  ├─ contact/           # Contact page
│  ├─ menu/              # Menu page
│  ├─ home-sections/     # Home page sections
│  ├─ globals.css        # Global styles
│  ├─ layout.tsx         # App layout
│  └─ page.tsx           # Home page
├─ components/           # Reusable components
├─ prisma/               # Prisma schema and seed
├─ public/               # Images and favicon
├─ styles/               # Tailwind or custom styles
├─ .env                  # Environment variables
├─ package.json          # Dependencies & scripts
└─ tsconfig.json         # TypeScript configuration
```

---

## Features

- **Hero Section** with full-screen background and CTA button
- **Featured Dishes** section with images, descriptions, and pricing
- **About Section** with gradient background
- **Contact Section** with address, hours, phone, and embedded Google Map
- **Responsive Design** for mobile, tablet, and desktop
- **Optional Animations** using Framer Motion

---

## Technologies

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Prisma](https://www.prisma.io/)
- [Lucide React](https://lucide.dev/)
- [Framer Motion](https://www.framer.com/motion/) (optional)

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/the-nonymous-mellow/Local-Diner-Nextjs.git
cd local-diner
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```
DATABASE_URL="file:./dev.db"
```

### 4. Run database migrations

```bash
npx prisma migrate dev --name init
```

### 5. Seed the database

```bash
npx prisma db seed
```

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Available Scripts

- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm start` – Start production server
- `npm run lint` – Run ESLint
