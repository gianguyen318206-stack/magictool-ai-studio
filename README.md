# MagicTool AI Studio

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)](https://www.typescriptlang.org/)

An open-source **Next.js + TypeScript AI Creative Studio** for generating AI images, composing motion MP4 videos with **FFmpeg**, synthesizing neural voiceovers (**Microsoft Edge TTS**), burning TikTok/Shorts-style `.ass` subtitles, and engineering prompts via the built-in **Support Magic** copilot.

Built with an **offline-first architecture** powered by IndexedDB (Dexie.js), optional OpenAI-compatible AI Gateway integration, and optional Supabase cloud sync & media storage.

---

## Features

- **Image Studio (`/app/image`):** Generate images across 5 aspect ratios (`1:1`, `16:9`, `9:16`, `4:3`, `3:4`) and 5 visual style presets, with interactive zoom/pan inspection and prompt enhancement.
- **Video Motion Studio (`/app/video`):**
  - **Text-to-Video & Image-to-Video** workflows via a configured OpenAI-compatible gateway or local FFmpeg `zoompan` motion rendering (`static`, `dolly`, `pan`, `drone`).
  - **Neural Voiceover (`lib/tts-service.ts`):** Synthesizes Vietnamese and English narration with `node-edge-tts` (with fallback support).
  - **Automated `.ass` Subtitles:** Generates styled lower-third captions (`tiktok-yellow`, `modern-white`, `neon-cyan`) muxed into H.264 MP4 output via FFmpeg.
- **Support Magic Copilot (`/app/support-magic` & floating drawer):** Interactive prompt director and one-click prompt enhancer that exports `[PROMPT_ANH]` and `[PROMPT_VIDEO]` directly into Image/Video Studios.
- **Projects & Creations Library (`/app/projects`, `/app/creations`):** Organize generated media into campaigns, preview assets, export JSON backups, and sync seamlessly with IndexedDB.
- **Zero-Config Fallback Mode:** Works out of the box locally without requiring API keys or cloud credentials; plug in any OpenAI-compatible endpoint or Supabase project whenever needed.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Lucide React |
| Client Persistence | Dexie.js (IndexedDB) + `localStorage` |
| Media & Audio | `ffmpeg-static`, `node-edge-tts`, ASS Subtitles |
| Optional Cloud Sync | Supabase Postgres & Storage (`@supabase/supabase-js`) |
| AI Gateway | OpenAI-compatible `/v1/chat/completions`, `/v1/images/generations`, `/v1/videos/generations` |

---

## Quick Start

### Prerequisites

- **Node.js** 20+ (22 LTS recommended)
- **npm** 10+

### Installation

```bash
git clone https://github.com/gianguyen318206-stack/magictool-ai-studio.git
cd magictool-ai-studio
npm install
```

Copy the environment template (optional — the app runs in fallback mode even if variables are omitted):

```bash
cp .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

All environment variables are optional. Configure them in `.env.local` (or in your hosting provider such as Vercel) to connect external services:

| Variable | Default | Description |
| --- | --- | --- |
| `AI_GATEWAY_BASE_URL` | `""` | Base URL of an OpenAI-compatible gateway (supports `OPENAI_BASE_URL` or `NINEROUTER_URL` as aliases). |
| `AI_GATEWAY_API_KEY` | `""` | Bearer API key for the gateway (supports `OPENAI_API_KEY` or `NINEROUTER_API_KEY` as aliases). |
| `AI_CHAT_MODEL` | `gpt-4o-mini` | Chat model used for prompt translation and Support Magic. |
| `AI_IMAGE_MODEL` | `gpt-image-1` | Image model requested from `/v1/images/generations`. |
| `AI_VIDEO_MODEL` | `sora-2` | Video model requested from `/v1/videos/generations`. |
| `NEXT_PUBLIC_SUPABASE_URL` | `""` | Optional Supabase project URL for cloud persistence. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `""` | Optional Supabase publishable/anon key. |
| `NEXT_PUBLIC_SUPABASE_MEDIA_BUCKET` | `magictool-media` | Supabase Storage bucket name for generated images and MP4 videos. |
| `FFMPEG_PATH` | `""` | Optional custom path to an `ffmpeg` binary (defaults to `ffmpeg-static` or `PATH`). |

---

## Optional Supabase Setup

When `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set, `lib/supabase.ts` syncs projects, creations, jobs, and rendered media to Supabase:

- Storage bucket: `magictool-media` (public read recommended for direct playback)
- Tables:
  - `magictool_projects` (`id`, `name`, `description`, `created_at`, `updated_at`)
  - `magictool_creations` (`id`, `job_id`, `kind`, `title`, `prompt`, `project_id`, `preview_kind`, `asset_url`, `saved_file_path`, `is_demo`, `settings`, `created_at`)
  - `magictool_jobs` (`id`, `kind`, `mode`, `status`, `prompt`, `settings`, `project_id`, `reference_image_url`, `progress`, `error_message`, `result_asset_url`, `saved_file_path`, `created_at`, `updated_at`)

If Supabase is not configured, MagicTool AI Studio automatically operates purely on local IndexedDB (`MagicToolAIDatabase`).

---

## Project Structure

```text
app/
├── api/
│   ├── generate/image/route.ts    # Prompt translation & AI image generation
│   ├── generate/video/route.ts    # AI video / FFmpeg motion + Edge TTS + ASS muxing
│   ├── router/status/route.ts     # Gateway & storage health endpoint
│   └── support-magic/route.ts     # Prompt engineering & chat copilot API
├── app/                           # Authenticated/workspace studio routes
│   ├── creations/                 # Media gallery & filter view
│   ├── image/                     # Image Studio
│   ├── projects/                  # Campaign & project management
│   ├── settings/                  # Gateway status, model defaults & JSON backup
│   ├── support-magic/             # Fullscreen AI prompt director
│   └── video/                     # Video Motion Studio
└── page.tsx                       # Public landing page
components/                        # Studio shell, navigation & Support Magic drawer
features/generation/               # GenerationProvider contract & client orchestrator
lib/
├── constants.ts                   # Aspect ratios, styles, motion presets, TTS voices
├── db/index.ts                    # Dexie IndexedDB schema & optional cloud sync hooks
├── router-config.ts               # Gateway client, FFmpeg renderer & media storage helpers
├── supabase.ts                    # Optional Supabase Postgres & Storage integration
└── tts-service.ts                 # Edge Neural TTS & ASS subtitle composer
types/                             # Shared TypeScript interfaces
```

---

## Scripts

```bash
npm run dev        # Start local Next.js dev server
npm run typecheck  # Run TypeScript type checking (tsc --noEmit)
npm run lint       # Run ESLint
npm run build      # Build production bundle
npm run start      # Start production server
```

---

## Contributing & Security

Contributions, bug reports, and feature ideas are welcome! Please read:
- [Contributing Guide](./CONTRIBUTING.md)
- [Security Policy](./SECURITY.md)

## License

Licensed under the [MIT License](./LICENSE).
