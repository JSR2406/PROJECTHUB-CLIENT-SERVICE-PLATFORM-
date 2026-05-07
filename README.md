<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:1a1f35,100:58A6FF&height=160&section=header&text=ProjectHub&fontSize=42&fontColor=58A6FF&fontAlignY=45&animation=fadeIn"/>

# 🚀 ProjectHub — Client Service Platform

**A modern full-stack platform connecting clients with service providers — featuring an AI-powered chatbot assistant, portfolio showcase, and seamless project matching.**

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

🔗 **[Live Demo](https://projecthub-steel.vercel.app)**

</div>

---

## 🧠 Overview

**ProjectHub** is a client-service matching platform built with Next.js 14 and Supabase. It enables clients to discover skilled service providers, browse portfolios, interact via AI chatbot, and manage project workflows — all in one sleek, modern interface.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 💼 **Portfolio Showcase** | Service providers display projects, skills, and case studies |
| 🤖 **AI Chatbot** | Intelligent assistant for client queries and project scoping |
| 🔍 **Smart Matching** | Match clients with providers based on project requirements |
| 📊 **Dashboard** | Track active projects, proposals, and analytics |
| 🔒 **Auth** | Supabase authentication with role-based access |
| 📱 **Responsive UI** | Mobile-first design with smooth animations |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript (61.7%) |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Authentication |
| **Styling** | CSS Modules |
| **Fonts** | Geist (next/font) |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
PROJECTHUB-CLIENT-SERVICE-PLATFORM-/
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── page.tsx        # Home page
│   │   ├── portfolio/      # Portfolio section
│   │   └── chatbot/        # AI chatbot section
│   ├── components/         # Reusable UI components
│   └── lib/                # Supabase client & utilities
├── public/                 # Static assets
├── SUPABASE_SETUP.md       # Database setup guide
└── package.json
```

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/JSR2406/PROJECTHUB-CLIENT-SERVICE-PLATFORM-.git
cd PROJECTHUB-CLIENT-SERVICE-PLATFORM-

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your Supabase URL & anon key

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔑 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

See `SUPABASE_SETUP.md` for full database schema setup instructions.

---

## 👨‍💻 Author

**Janmejay Singh Rathore**
- 🐙 GitHub: [@JSR2406](https://github.com/JSR2406)
- 💼 LinkedIn: [janmejay-singh-rathore](https://linkedin.com/in/janmejay-singh-rathore)
- 📧 Email: janmejaysingh2406@gmail.com

<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:58A6FF,100:0D1117&height=100&section=footer"/>
</div>
