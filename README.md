# CareerOS – AI Employability Intelligence Platform

CareerOS is an ultra-premium, enterprise-grade SaaS platform designed for colleges, universities, and placement cells. It leverages **Google Gemini AI** to track placement readiness, identify skill gaps, predict hiring potential, and generate personalized career growth plans for students.

Designed with a **Space Theme** (deep void blacks, cosmic gradients, glassmorphism) and inspired by Linear, Vercel, and Stripe, it delivers a venture-backed SaaS experience.

---

## 🛠️ Technology Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS, Custom Space Theme, Framer Motion, Recharts, Lucide Icons |
| **Database** | **MySQL 8.0** (Local, PlanetScale, or Aiven) |
| **ORM** | Prisma ORM |
| **Authentication** | NextAuth v5 (Auth.js) with Credentials & Role-Based Access Control (RBAC) |
| **AI Engine** | **Google Gemini API** (`gemini-1.5-pro` & `gemini-1.5-flash`) |
| **File Storage** | Cloudinary (Resume PDF uploads & parsing) |
| **Deployment** | Vercel (Recommended) |

---

## 📁 Project Structure

```text
careeros/
├── app/
│   ├── (auth)/             # Login, Register, Forgot Password
│   ├── (dashboard)/        # Protected routes (student, officer, admin)
│   ├── api/                # NextAuth and webhook endpoints
│   └── layout.tsx          # Root layout with premium typography
├── actions/                # Next.js Server Actions (AI, Resume, Roadmap)
├── components/             # Reusable UI (Sidebar, TopNav, Charts, AI Coach)
├── database/               # Raw MySQL schema file (schema.sql)
├── lib/                    # Prisma client, Auth config, Gemini AI helper, utilities
├── prisma/                 # Prisma schema and seed script
└── public/                 # Static assets
```

---

## 🏁 How to Run Locally

Follow these steps to get CareerOS running on your local machine in minutes.

### 1. Prerequisites
- Node.js 18.17 or later
- MySQL 8.0+ installed locally, OR a cloud MySQL database (like [PlanetScale](https://planetscale.com/))
- A Google Gemini API Key (Get one free at [Google AI Studio](https://aistudio.google.com/app/apikey))
- A Cloudinary account (Free tier is sufficient)

### 2. Clone and Install Dependencies
```bash
npm install
```

### 3. Database Setup (Two Options)

**Option A: Using Prisma (Recommended)**
Prisma will automatically create the tables based on the `schema.prisma` file.
```bash
npx prisma db push
npm run db:seed
```

**Option B: Using Raw SQL**
If you prefer to run the schema directly, open your MySQL client (MySQL Workbench, DBeaver, or terminal) and execute the provided SQL file:
```bash
mysql -u root -p < database/schema.sql
```
*(Note: After running the SQL file, you still need to run `npx prisma db pull` to sync Prisma, and use the Prisma seed script to populate mock users with hashed passwords).*

### 4. Environment Variables
Copy the example file and fill in your credentials:
```bash
cp .env.example .env.local
```

Open `.env.local` and update the values:
```env
# Database (MySQL)
# Local: mysql://root:yourpassword@localhost:3306/careeros
# Cloud (PlanetScale): mysql://USER:PASSWORD@HOST:PORT/DATABASE?sslaccept=strict
DATABASE_URL="mysql://root:password@localhost:3306/careeros"

# NextAuth
NEXTAUTH_SECRET="generate-a-random-string-here-use-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# Google Gemini AI
GEMINI_API_KEY="your-gemini-api-key-here"

# Cloudinary (For Resume Uploads)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
```

### 5. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000/login](http://localhost:3000/login) in your browser.

---

## 🔑 Demo Credentials

The `npm run db:seed` command populates the database with realistic mock data. Use these to test different roles:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Student** | `aarav.sharma@careeros.edu` | `student123` |
| **Officer** | `officer@careeros.edu` | `officer123` |
| **Admin** | `admin@careeros.edu` | `admin123` |

---

## ✨ Key Features Implemented

- **AI Employability Engine**: Gemini-powered readiness scores, hiring probabilities, and skill gap analyses.
- **Recruiter Perspective Mode**: Simulates a real hiring manager's evaluation with verdicts, confidence scores, and risk factors.
- **Resume Intelligence**: Drag-and-drop PDF upload with AI ATS scoring, keyword extraction, and formatting recommendations.
- **120-Day Career Roadmap**: Personalized, actionable learning and project milestones with interactive progress tracking.
- **Skill Gap Analysis**: Visual comparison of current skills vs. industry requirements with role compatibility charts.
- **Interview Preparation Assistant**: Interactive mock interview practice with simulated AI evaluation and feedback.
- **AI Career Coach**: Floating, context-aware chat assistant for real-time career guidance.
- **Executive Dashboards**: Real-time institutional health metrics, department benchmarking, skill heatmaps, and leaderboards.
- **Enterprise Student Directory**: Advanced filtering, sorting, and search capabilities for placement officers.
- **Smart Notification Center**: Real-time alerts for score changes, risk factors, and new AI recommendations.

---

## 🚀 Deployment to Production

1. Push your code to GitHub.
2. Connect your repository to **Vercel**.
3. Add all environment variables from `.env.local` to your Vercel project settings.
4. Ensure your `DATABASE_URL` points to a production MySQL database (PlanetScale is highly recommended for Next.js/Vercel).
5. Run `npx prisma db push` in the Vercel deployment settings or via Vercel CLI.
6. Deploy!

---
*Built with precision by MuleRun Super Agent.*