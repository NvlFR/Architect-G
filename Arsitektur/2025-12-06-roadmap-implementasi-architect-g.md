
# Roadmap Implementasi Architect-G

## Analisis Blueprint

**Architect-G** adalah web app AI Agent yang mengubah ide abstrak menjadi start-kit development lengkap dengan fitur:
- Generate technical spec via Gemini 3 Pro
- Auto-create GitHub repo & issues
- Generate bash init script
- Auto-generate README.md

---

## Phase 1: Foundation Setup (Hari 1-2)

### 1.1 Project Initialization
```bash
npx create-next-app@latest architect-g --typescript --tailwind --eslint --app --src-dir=false
cd architect-g
```

### 1.2 Install Dependencies
```bash
# Core AI
npm install ai @ai-sdk/google

# Auth & GitHub
npm install next-auth@beta octokit

# UI Components
npx shadcn@latest init
npx shadcn@latest add button card input textarea tabs dialog toast

# State & Markdown
npm install zustand react-markdown remark-gfm
```

### 1.3 Setup Environment
```env
# .env.local
GOOGLE_GENERATIVE_AI_API_KEY=xxx
AUTH_SECRET=xxx
AUTH_GITHUB_ID=xxx
AUTH_GITHUB_SECRET=xxx
```

---

## Phase 2: Core Infrastructure (Hari 3-4)

### 2.1 Auth.js Configuration
- Setup `app/api/auth/[...nextauth]/route.ts`
- Configure GitHub OAuth provider
- Session handling untuk akses token GitHub

### 2.2 Zustand Store
- Blueprint state management
- Conversation history
- Export status tracking

### 2.3 AI Prompt System
- Buat `lib/ai-prompts.ts` dengan SYSTEM_PROMPT
- Parser untuk ekstrak sections dari output AI

---

## Phase 3: Blueprint Generator Engine (Hari 5-7)

### 3.1 API Route `/api/chat`
- Vercel AI SDK streaming dengan Gemini 3 Pro
- Structured output dengan system prompt

### 3.2 Chat UI Components
- `components/chat/message.tsx` - Markdown renderer
- `components/chat/input-panel.tsx` - Input area + tech stack selector
- Real-time streaming display

### 3.3 Dashboard Page
- Layout dengan sidebar history
- Main chat area
- Action panel preview

---

## Phase 4: GitHub Automator (Hari 8-10)

### 4.1 GitHub Utils
- `lib/github-utils.ts` - Helper functions Octokit
- Create repository function
- Create issues batch function

### 4.2 API Route `/api/github/create`
- Parse Development Roadmap section
- Extract checklist items
- Batch create issues

### 4.3 Export Flow UI
- Modal konfirmasi nama repo
- Progress indicator
- Success/error handling

---

## Phase 5: Bootstrapper & Documenter (Hari 11-12)

### 5.1 Script Extractor
- Parse bash code block dari output
- Copy to clipboard functionality

### 5.2 README Generator
- Extract README section
- Download sebagai file .md

### 5.3 Action Panel
- `components/chat/action-panel.tsx`
- Tombol: Export GitHub, Copy Script, Download README

---

## Phase 6: Polish & Deploy (Hari 13-14)

### 6.1 UI/UX Refinement
- Loading states
- Error boundaries
- Toast notifications
- Responsive design

### 6.2 Testing
- Test AI generation flow
- Test GitHub integration
- Test export functions

### 6.3 Deployment
- Deploy ke Vercel
- Setup environment variables
- Configure GitHub OAuth callback URL

---

## Dependency Graph

```
Phase 1 (Foundation)
    ↓
Phase 2 (Infrastructure)
    ↓
Phase 3 (Blueprint Engine) ←── Core Feature
    ↓
Phase 4 (GitHub Automator) ←── Killer Feature
    ↓
Phase 5 (Bootstrapper & Documenter)
    ↓
Phase 6 (Polish & Deploy)
```

---

## Estimasi Timeline

| Phase | Durasi | Prioritas |
|-------|--------|-----------|
| Foundation | 2 hari | Critical |
| Infrastructure | 2 hari | Critical |
| Blueprint Engine | 3 hari | Critical |
| GitHub Automator | 3 hari | High |
| Bootstrapper & Docs | 2 hari | Medium |
| Polish & Deploy | 2 hari | High |

**Total: ~14 hari kerja**

---

## Quick Start Command

Jika disetujui, saya akan mulai dengan:
1. Initialize Next.js project
2. Install semua dependencies
3. Setup struktur direktori sesuai blueprint
4. Konfigurasi dasar Auth.js dan AI SDK
