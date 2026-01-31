## Global Tech Atlas

Global Tech Atlas is a planetary technology intelligence hub built on Next.js 16. It visualises worldwide innovation activity across capital flows, compute infrastructure, regulatory shifts, and breakthrough programs so decision-makers can act with confidence.

### ✨ Key Experiences

- **Hero intelligence feed** — Live snapshot of planetary innovation corridors, orbital telemetry, and public innovation labs.
- **Global metrics dashboard** — Precomputed KPIs with trend deltas spotlighting R&D spend, cross-border deals, and infrastructure capacity.
- **Regional spotlights** — Deep dives into the strengths, flagships, and emerging specialties of five major tech ecosystems.
- **Signal briefings & market sentiment** — Curated stories and KPI capsules to keep leadership aligned on global shifts.
- **Milestone timeline** — Chronological feed of sovereign compute launches, quantum backbone activations, and climate-positive campuses.
- **Innovation program directory** — Snapshot of cross-regional accelerators and their deployment reach.

### 🛠️ Stack Highlights

- **Framework**: Next.js 16 (App Router) + React 19
- **Styling**: Tailwind CSS v4 with bespoke global gradient and aurora layers
- **Type Safety**: TypeScript-first data models for all intelligence feeds
- **Build**: Static prerendered output optimised for Vercel deployments

### 🚀 Running Locally

```bash
npm install
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000) to explore the live dashboard. Update `src/app/page.tsx` or data in `src/data/global-tech.ts` to tailor the experience.

### ✅ Production Build

```bash
npm run lint
npm run build
```

Both commands should complete without errors before deploying.

### 📂 Project Structure

```
src/
  app/               # Next.js app router entrypoints
  data/              # Strongly typed global tech datasets
public/              # Static assets
```

### 📡 Deployment

The project is optimised for Vercel. Once the build is green, deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-811642fb
```

After deploy, verify the production endpoint:

```bash
curl https://agentic-811642fb.vercel.app
```

Enjoy exploring the global technology pulse.
