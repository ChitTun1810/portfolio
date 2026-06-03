# 🚀 ChitTun — Developer Portfolio

A full-stack, CMS-powered personal portfolio website built with **Next.js 16**, **MongoDB Atlas**, and **Prisma**. Features a beautiful animated public-facing portfolio and a fully-featured password-protected admin dashboard to manage all content dynamically — no code edits needed.

---

## ✨ Features

### 🌐 Public Portfolio
- **Hero Section** — Animated intro with typewriter role cycling, particle background, and CTA buttons
- **About** — Bio, stats (years of experience, projects, clients), and avatar
- **Skills** — Categorized skill cards with proficiency levels
- **Projects** — Filterable project showcase with tech tags, GitHub & live links
- **Experience** — Work and education timeline
- **Contact** — Contact form that saves messages to the database
- **Navbar & Footer** — Smooth scroll navigation with active-section highlighting

### 🔐 Admin Dashboard (`/admin`)
Password-protected dashboard with panels for:
| Panel | Description |
|---|---|
| **Overview** | Quick stats and recent activity |
| **Profile** | Edit name, bio, avatar, social links, CV URL |
| **Projects** | Add / edit / delete projects with image upload |
| **Skills** | Manage skills with categories, icons, and levels |
| **Experience** | Add work & education timeline entries |
| **Messages** | View, mark-as-read, and delete contact messages |
| **Settings** | Change admin password, toggle maintenance mode, set SEO meta |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Database | MongoDB Atlas |
| ORM | Prisma 5 |
| Auth | [iron-session](https://github.com/vvo/iron-session) (cookie-based) |
| Password Hashing | bcryptjs |
| Styling | Vanilla CSS (custom design system) |
| Deployment | Vercel |

---

## 📁 Project Structure

```
portfolio/
├── prisma/
│   └── schema.prisma          # MongoDB data models
├── public/                    # Static assets
├── src/
│   ├── app/
│   │   ├── page.tsx           # Public portfolio homepage
│   │   ├── layout.tsx         # Root layout & metadata
│   │   ├── globals.css        # Global styles & design tokens
│   │   ├── admin/             # Admin dashboard route
│   │   └── api/               # REST API routes
│   │       ├── auth/          # Login / logout / session
│   │       ├── profile/       # Profile CRUD
│   │       ├── projects/      # Projects CRUD
│   │       ├── skills/        # Skills CRUD
│   │       ├── experience/    # Experience CRUD
│   │       ├── messages/      # Messages CRUD
│   │       ├── settings/      # Settings CRUD
│   │       └── upload/        # Image upload handler
│   ├── components/
│   │   ├── portfolio/         # Public-facing sections
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ParticlesBg.tsx
│   │   └── admin/             # Admin dashboard components
│   │       ├── AdminDashboard.tsx
│   │       └── panels/
│   │           ├── Overview.tsx
│   │           ├── ProfilePanel.tsx
│   │           ├── ProjectsPanel.tsx
│   │           ├── SkillsPanel.tsx
│   │           ├── ExperiencePanel.tsx
│   │           ├── MessagesPanel.tsx
│   │           └── SettingsPanel.tsx
│   ├── lib/
│   │   └── seed.ts            # Database seeder
│   └── types/                 # TypeScript type definitions
├── .env.example               # Environment variable template
├── next.config.ts
├── prisma.config.ts
└── vercel.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- A **MongoDB Atlas** account and cluster

### 1. Clone the repository

```bash
git clone https://github.com/ChitTun1810/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

```env
# .env.local

# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority

# Session secret — must be at least 32 characters
# Generate with: openssl rand -hex 32
SESSION_SECRET=change_this_to_a_random_32_char_string_please
```

### 4. Push the Prisma schema to MongoDB

```bash
npx prisma db push
```

### 5. Seed the database (optional)

Populate your database with default content:

```bash
npx tsx src/lib/seed.ts
```

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.  
Open [http://localhost:3000/admin](http://localhost:3000/admin) to access the admin dashboard.

> **Default admin password:** Set during first-time setup via the Settings panel, or directly in the database seed.

---

## 🌍 Deployment (Vercel)

This project is pre-configured for Vercel deployment.

1. Push your repository to GitHub
2. Import the project in [Vercel](https://vercel.com/)
3. Add the following **Environment Variables** in the Vercel dashboard:
   - `MONGODB_URI`
   - `SESSION_SECRET`
4. Deploy — Vercel will handle the build automatically

---

## 🗄️ Database Models

| Model | Description |
|---|---|
| `Profile` | Personal info, avatar, social links, stats |
| `Skill` | Skills with category, icon, and proficiency level |
| `Project` | Portfolio projects with tech stack and links |
| `Experience` | Work and education history |
| `Message` | Contact form submissions |
| `Settings` | Admin password, maintenance mode, SEO metadata |

---

## 🔒 Authentication

Authentication uses **iron-session** (encrypted, signed HTTP-only cookies). There is a single admin account whose password hash is stored in the `Settings` collection. Passwords are hashed with **bcryptjs** before storage.

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 👤 Author

**ChitTun** — Software Developer based in Yangon, Myanmar

- GitHub: [@ChitTun](https://github.com/ChitTun)
- Portfolio: [your-portfolio-url.vercel.app](https://your-portfolio-url.vercel.app)
