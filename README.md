# GuestOS — Guest Record Keeping System

A Next.js 15/16 (App Router) + TypeScript + Tailwind CSS guest record keeping system,
with a modern glassmorphism UI in a blue/indigo palette.

## What's included

**Public site:** Home, About, FAQ, Contact, Privacy Policy, 404
**Auth UI:** Login, Register, Forgot Password, Reset Password
**Dashboard:** Overview (stat cards + charts + recent activity), Guest List, Add/Edit Guest,
Guest Details, Advanced Search, User Management, Analytics, Reports, Settings

All data is mock data in `data/guests.ts` and `data/users.ts` — no backend yet. Forms navigate
as if they saved successfully; swap in real API calls where noted with `// TODO: connect API`.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Folder structure

```
app/            → routes (App Router)
components/     → ui, layout, dashboard, guests, sections
data/           → mock data
types/          → TypeScript types
lib/            → utils (cn, formatDate)
```

## Not yet built (next steps)

These were intentionally left out of this pass to keep scope manageable — ask to add any of them:
- OCR scanning screen, QR code generation/printing
- Backup & Restore UI, Activity Logs timeline, Notification center
- Multi-document upload (Aadhaar/Passport/etc. as separate slots)
- Export to PDF/Excel (currently buttons are placeholders)
- Real authentication / API wiring
