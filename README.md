# 🌿 Afrin's Cooking — Private Culinary Atelier

> **A luxury, next-generation culinary platform and interactive recipe cookbook curated by Farjana Afrin .**  
> Built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, and Prisma ORM.

---

## ✨ Design System & Visual Identity

The platform features a **100% custom Luxe Emerald Gastronomy & Obsidian Command Deck** design system:

- **Palette**: Luxe Emerald (`#064e3b`, `#10b981`, `#059669`), Saffron Gold (`#f59e0b`, `#fbbf24`), Obsidian Titanium (`#06080F`, `#0B0F19`), and crisp Frosted Glass (`glass-surface`, `glass-dock`).
- **Typography**: High-editorial serif display typography paired with clean geometric body text.
- **Micro-Interactions**: Ambient radial glows, animated difficulty jewels, tactile scale triggers, and frosted glass telemetry HUDs.

---

## 🍽️ Key Features

### 1. 🌟 Public Experience
- **Dynamic Bento-Hero**: Instant keyword discovery, trending recipe pills, and Chef Frajana Afrin's featured culinary masterpiece.
- **Culinary Directory**: Meal & mood collections (Artisan Breakfast, Royal Heritage, Midday Bowls, Express 15-Min Meals, Gourmet Confections).
- **Cookbook Catalog**: Real-time multi-filter deck (Search, Category, Difficulty, Cuisine, and Sort by Newest/Rating/Time).
- **Magazine-Grade Recipe View**:
  - High-res culinary header with floating action controls.
  - Cooking telemetry HUD (Prep time, difficulty jewel, average ratings, user rating picker).
  - Interactive ingredient checklist with strikethrough state tracking.
  - Numbered step-by-step cooking timeline.
  - Verified community reviews and kitchen notes stream.

### 2. 👨‍🍳 Creator Kitchen Studio (User Dashboard)
- **Studio Overview**: Real-time metrics for uploaded recipes, saved bookmarks, and recent dishes.
- **Portfolio Manager**: Full management table with status toggles (`PUBLISHED`, `DRAFT`, `HIDDEN`) and instant deletion modals.
- **Interactive Recipe Builder**: 21:9 cover preview, dynamic ingredient builder, and step instruction creator.
- **Personal Vault**: Instant bookmarking and favorite dish collections.
- **Chef Profile**: Avatar portrait upload and public moniker customization.

### 3. 🛡️ Executive Admin Control Center
- **Telemetry Dashboard**: Live platform counters (Cooks, Recipes, Reviews, Saves) and real-time activity feeds.
- **Recipe Moderation Matrix**: Catalog-wide search, visibility toggling (`Hide` / `Publish`), and moderation deletion.
- **Cook Registry Matrix**: User permissions, role management, and suspension controls.
- **Kitchen Notes Moderation**: Review stream inspection and deletion.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router, Server Actions) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) with custom tokens |
| **Database & ORM** | [Prisma ORM](https://www.prisma.io/) with SQLite / PostgreSQL |
| **Authentication** | Secure HTTP-only JWT Cookie Session (`jose`, `bcryptjs`) |
| **Icons** | [Lucide React](https://lucide.dev/) |

---

## 📁 Project Structure

```
.
├── prisma/
│   ├── schema.prisma          # Database schema (User, Recipe, Rating, Comment, Favorite)
│   └── seed.ts                # Database seeder with authentic recipes & admin account
├── src/
│   ├── actions/               # Next.js Server Actions
│   │   ├── auth.ts            # Login, registration, profile update, session management
│   │   ├── recipes.ts         # Create, update, delete, query recipes
│   │   ├── interactions.ts    # Ratings, favorites, comments
│   │   └── admin.ts           # Admin moderation and telemetry stats
│   ├── app/                   # App Router routes
│   │   ├── (public)/          # Landing, Catalog, Detail, Categories
│   │   ├── login/ & register/ # Split-screen luxury auth hub
│   │   ├── dashboard/         # Creator Studio dashboard
│   │   ├── admin/             # Executive Command Center
│   │   ├── layout.tsx         # Global root layout & ambient glow
│   │   └── globals.css        # Glassmorphism utilities & custom scrollbars
│   ├── components/
│   │   ├── layout/            # Navbar, Footer, Sidebar
│   │   ├── recipes/           # RecipeCard, RecipeForm, RatingStars, FavoriteButton, CommentSection
│   │   └── ui/                # Button, Input, Modal, LoadingSkeleton
│   ├── lib/                   # Auth, Prisma client, and utility helpers
│   └── types/                 # Shared TypeScript interfaces
├── public/                    # Static assets & image uploads
├── tailwind.config.js         # Custom theme colors, animations & shadows
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18.17+ or higher
- npm or yarn

### 2. Installation
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="super-secret-key-change-in-production-32-chars-min"
```

### 4. Database Setup & Seed
Generate the Prisma client, push migrations, and seed initial gourmet recipes:
```bash
npx prisma generate
npx prisma db push
npm run prisma:seed
```

### 5. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Default Access Credentials

After running the seed script, you can log in with:

| Account Type | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **System Administrator** | `admin@afrincooking.com` | `admin123` | `ADMIN` |
| **Farjana Afrin (Head Chef)** | `tahmina@afrincooking.com` | `password123` | `USER` |

---

## 📦 Production Build

To create an optimized production build:
```bash
npm run build
npm start
```

---

## 📄 License
MIT © Afrin's Cooking — Curated by Farjana Afrin.

