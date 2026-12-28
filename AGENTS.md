<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated; the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

# Brand & Design Guidelines for mohammadrony.com

This file is the source of truth for design, copy, typography, color, and engineering decisions on `mohammadrony.com`.

## 1. Identity & Positioning
- **Public Name:** Mohammad Rony (legal name `Md. Ashadousjaman Rony` is reserved for contracts, invoices, tax forms, and LLC documents).
- **Positioning:** Remote DevOps Engineer based in Dhaka, Bangladesh, working with US, European, and global engineering teams on cloud platforms, Kubernetes, DevSecOps, and AI infrastructure.
- **Language:** 100% English copy across every page, heading, button, and metadata field. Keep writing plain, direct, human, and factual. Never use em dashes, en dashes, or generic AI filler words.

## 2. Color System (Prophetic Green & Pure White)
Inspired by the authentic tradition of Prophet Muhammad (SAW) loving **green** and **white**, the site uses a crisp, vibrant green-and-white system rather than muted monochrome gray:
- **Canvas (Pure White / Alabaster):** `#FAFAF8` (page background) and `#FFFFFF` (elevated cards/surfaces).
- **Primary Brand Green (Medina / Prophetic Emerald):** `#0F5132` (deep anchor) and `#0F6B43` (primary interactive actions).
- **Vibrant Emerald Accent:** `#10B981` (live indicators, subtle glows, active highlights, geometric line accents).
- **Soft Emerald Tint:** `#ECFDF5` / `#E6F4EE` (subtle pill fills, icon badges, gentle hero aura).
- **Warm Brass / Gold Micro-Accent (sparingly):** `#B8923A` (fine 1px geometric ornaments, corner hairlines, and subtle hover highlights).
- **Primary Ink:** `#111815` (deep forest-tinted charcoal) and `#46544D` (secondary body text).
- **Borders:** `#DCE5DF` (crisp subtle green-tinted white border) and `#B7CEC0` (hover border).

## 3. Subtle Arabic Calligraphic & Islamic Geometric Vibe (English Copy Only)
We do NOT place random Arabic text or heavy stereotypical clip-art on the site. Instead, we translate the craft, poise, rhythm, and geometry of classical Arabic calligraphy and Islamic architecture into subtle modern web details:
- **Calligraphic Stroke Contrast in Typography:**
  - Pair an expressive high-contrast editorial serif for major display headings and accents (e.g., `Cormorant Garamond` or `Fraunces`, where thick downstrokes and delicate hairlines echo the reed-pen *qalam* rhythm of Naskh/Thuluth) with crisp `Geist` (body) and `Geist Mono` (technical specs, stack tags, metrics).
  - Use subtle italic serif emphasis on key words in headings for natural calligraphic flow.
- **Geometric Ornaments & Hairline Dividers:**
  - Replace plain flat horizontal dividers with ultra-fine (`1px`) symmetrical geometric dividers featuring a small centered 8-point star (*Rub el Hizb*) or diamond-lozenge node in muted emerald (`#0F6B43`) or warm brass (`#B8923A`).
  - Use a very faint, low-opacity (`3%-5%`) Islamic geometric tessellation or octagonal lattice watermark in the hero background instead of generic gray dots.
- **Architectural Framing & Details:**
  - Subtle arched or precision-bordered card accents, hairline top-edge emerald highlights on hover, and delicate geometric bullet markers (`◆` or miniature 8-point star SVG) for capability lists.
  - Keep generous white breathing room so the emerald accents and calligraphic typography feel serene, confident, and alive rather than cluttered.
- **Logo Mark (`public/logo-dark.svg` & `public/logo-light.svg`):**
  - The geometric `R` + hexagonal molecular mark with a clean visible gap between the `R` and the diagonal hexagon bond. Keep uniform rounded-cap monoline strokes.

## 4. UI Polish & Interaction Rules
- **Buttons:** Clean, crisp hover color transitions and subtle elevation. No sliding double-text roll animations.
- **Hero CTAs:** Maximum 2 purposeful buttons (`Book a Call` -> `https://cal.com/mohammadrony` as primary emerald CTA, `View Work` -> `/work` as secondary). Keep `Contact` in the top navigation bar.
- **Motion:** Subtle, purposeful Framer Motion transitions (`ScrollReveal` / `whileInView`) that respect `prefers-reduced-motion`.
- **Single Responsibility:** No `/admin` dashboard inside `portfolio`. Twenty CRM lives separately at `https://admin.mohammadrony.com` (on-demand via `crm start` / `crm stop`).

## 5. Technical & SEO Standards
- Keep `app/layout.tsx` metadata, canonical URLs (`https://mohammadrony.com`), `sitemap.xml`, `Person` JSON-LD, and `ProfessionalService` JSON-LD truthful and aligned with `DevOps Engineer` (Remote, Dhaka, Bangladesh).
- `/api/contact` must always save to Prisma Postgres, send Gmail notification via `lib/mailer.ts`, and wrap Twenty CRM sync (`lib/twenty.ts`) in `try/catch` so inquiries never fail when the local CRM is offline.
- **Docs Content Source of Truth:** Never write or edit documentation directly inside `content/`. Docs are synced via `pnpm sync` (`scripts/sync-content.sh`, which uses `rsync --delete`) from upstream repos (`~/Projects/Primary/Kubernetes`, `Linux`, `Cloud`, `Docker`, `Database`, `Ansible-playbook`, `Virtualization`, `Windows`). Always author new docs in the upstream source repo first, then run `PROJECTS_DIR=~/Projects/Primary pnpm sync`.
- **Documentation & Content Quality Bar (No Incomplete Docs):** Never produce partial, theoretical, or SEO-filler documentation. Even a small command or focused topic must be complete end-to-end from a real user's perspective (exact prerequisites, runnable commands or manifests, verification steps, expected output, and real edge cases). If the user asks to draft a quick, vague, or unverified doc, push back first and ask whether they want to build the full verified end-to-end picture or skip it completely.
- Run `pnpm build` before committing changes. Keep Semgrep security invariants (`isUnderContentDir()`, `{/* nosemgrep: react-dangerouslysetinnerhtml */}` on the same line) intact.
