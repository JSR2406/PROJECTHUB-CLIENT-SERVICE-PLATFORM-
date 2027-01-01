<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:1a1f35,100:58A6FF&height=160&section=header&text=ProjectHub&fontSize=42&fontColor=58A6FF&fontAlignY=45&animation=fadeIn"/>

# 🚀 ProjectHub — Client Service Platform

**A prototype client-service portal with an explicitly opt-in fictional demo and a public portfolio showcase. Live client authentication, data access, messaging and billing are disabled pending server-side ownership and payment verification.**

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

🔗 **[Existing public deployment (not updated by this proposal)](https://projecthub-steel.vercel.app)**

</div>

---

## 🧠 Overview

**ProjectHub** is a client-service matching platform built with Next.js 16 and Supabase. It enables clients to discover skilled service providers, browse portfolios, interact via AI chatbot, and manage project workflows — all in one sleek, modern interface.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 💼 **Portfolio Showcase** | Service providers display projects, skills, and case studies |
| 🤖 **AI Chatbot** | Intelligent assistant for client queries and project scoping |
| 🔍 **Smart Matching** | Match clients with providers based on project requirements |
| 📊 **Dashboard** | Track active projects, proposals, and analytics |
| 🔒 **Auth** | Live authentication unavailable; fictional demo scopes only |
| 📱 **Responsive UI** | Mobile-first design with smooth animations |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript (61.7%) |
| **Database** | Supabase schema proposal; browser access disabled |
| **Auth** | Unavailable pending real tenant authentication |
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
│   └── lib/                # Live Supabase client disabled; utilities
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

# Optional fictional demo (omit for unavailable mode)
printf 'NEXT_PUBLIC_PROJECTHUB_DEMO_MODE=true\n' > .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔑 Environment Variables

```env
NEXT_PUBLIC_PROJECTHUB_DEMO_MODE=true
```

Do not configure real client data. See `SUPABASE_SETUP.md` for the review-only schema/migration and live release gates.

---

## 👨‍💻 Author

**Janmejay Singh Rathore**
- 🐙 GitHub: [@JSR2406](https://github.com/JSR2406)
- 💼 LinkedIn: [janmejay-singh-rathore](https://linkedin.com/in/janmejay-singh-rathore)
- 📧 Email: janmejaysingh2406@gmail.com

<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:58A6FF,100:0D1117&height=100&section=footer"/>
</div>

## Data mode and safety hold

Set `NEXT_PUBLIC_PROJECTHUB_DEMO_MODE=true` at build time to browse the fictional client/admin demo. Default mode is unavailable: even configured Supabase credentials do not enable live client data, accounts, messaging or billing. The login/register views do not collect credentials. Demo records are clearly labelled, client view is scoped to one synthetic client, and sample invoice status is not verified payment evidence. Draft project and message interactions remain local only, attachments and billing writes disabled, no background sync. See `SUPABASE_SETUP.md` and the review-only containment migration. Do not deploy or connect real records until actual tenant authentication and policy integration are tested.

Run `npm run test:data` for pure synthetic data-scope/provenance checks; then `npm run build`. SQL source checks are not database policy execution. A real Supabase emulator/access test, migration, browser verification and production assessment remain separate gates.

## Dependency security follow-up (2027-01-01)
Exact prior draft dependency audit (all installed and development dependencies, no omitted scopes): 20 findings (2 critical, 13 high, 4 moderate, 1 low). Pinned Next.js and matching eslint-config-next from 16.1.6 to 16.5.3; applied compatible transitive fixes to the lockfile without forcing major upgrades or running installation scripts. Fresh full npm audit after the locked install reported 0 findings (exit 0, 465 dependency entries). The 8 synthetic data-policy tests, TypeScript check, and Next 16.5.3 default unavailable-mode production build (21 static pages) passed locally. Audit results are a dated dependency snapshot, not a full application/security certification. No live auth, Teable, Supabase, messaging, payment, or deployment was enabled; previous production release gates remain.
