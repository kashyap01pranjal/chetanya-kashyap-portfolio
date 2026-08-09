# 3D Developer Portfolio - Chetanya Kashyap

A high-performance, interactive 3D WebGL developer portfolio built with React, React Three Fiber, Three.js, Tailwind CSS, Zustand, and Supabase PostgreSQL.

## Features

- **Interactive 3D WebGL Workstation**: Workspace canvas with custom shaders, camera controls, and lighting.
- **Inquiry & Contact System**: Serverless API & Supabase PostgreSQL database integration for persistent inquiry storage (`docs/INQUIRY-SYSTEM.md`).
- **Visitor Personas**: Customized views for Recruiters, Developers, and Clients.
- **Audio Sound Engine**: Web Audio API sound effects for interactive UI actions.
- **Production Performance**: Dynamic manual chunking and bundle optimization.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Fill in your Supabase project URL and keys:
```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Setup Database Schema
Execute `supabase/schema.sql` in your Supabase SQL Editor to create the `inquiries` table and configure Row Level Security (RLS).

### 4. Run Development Server
```bash
npm run dev
```

### 5. Run Unit Tests & Build
```bash
npm test
npm run build
```

## Documentation

For full details on the contact inquiry pipeline, PostgreSQL database schema, security model, and Vercel deployment, refer to [docs/INQUIRY-SYSTEM.md](docs/INQUIRY-SYSTEM.md).
