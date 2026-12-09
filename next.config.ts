import type { NextConfig } from "next";

const SCOREMATE_URL = "https://score-mate-ronanprughs-projects.vercel.app";
const ESPN_FANTASY_URL = "https://espn-fantasy-stats.vercel.app";
const RAILRAT_URL = "https://railrat-pretty-view.pages.dev";
// NOTE: confirm this once the Vercel project exists — it follows the same
// team-scoped pattern as ScoreMate, but the real alias is whatever Vercel
// assigns on first deploy.
const DAILY_GAMES_URL = "https://daily-games-hub-ronanprughs-projects.vercel.app";
// The project's public production alias. (The team-scoped
// study-ronanprughs-projects alias sits behind Vercel Authentication, so a
// server-side rewrite to it would get a login redirect.)
const STUDY_URL = "https://study-ivory-two.vercel.app";
// Chillion's public production domain (the team-scoped alias is behind
// Vercel Authentication, same as Study).
const CHILLION_URL = "https://chillion.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/ScoreMate",
        destination: `${SCOREMATE_URL}/ScoreMate`,
      },
      {
        source: "/ScoreMate/:path*",
        destination: `${SCOREMATE_URL}/ScoreMate/:path*`,
      },
      // Auth.js builds its absolute URLs (Google redirect_uri, magic-link
      // callbacks) at the domain root with no /ScoreMate prefix, so auth
      // endpoints must be proxied from the root onto ScoreMate's
      // basePath-prefixed handler.
      {
        source: "/api/auth/:path*",
        destination: `${SCOREMATE_URL}/ScoreMate/api/auth/:path*`,
      },
      // ESPN Fantasy Stats is a Vite SPA served under /espn-fantasy-stats
      // (Vite `base`), so it already emits prefixed asset + API URLs. The
      // espn app's own vercel.json maps those prefixed paths onto its assets
      // and Cloud Run backend.
      {
        source: "/espn-fantasy-stats",
        destination: `${ESPN_FANTASY_URL}/espn-fantasy-stats`,
      },
      {
        source: "/espn-fantasy-stats/:path*",
        destination: `${ESPN_FANTASY_URL}/espn-fantasy-stats/:path*`,
      },
      // Daily Games Hub — Next.js app with basePath "/games", so it already
      // emits prefixed asset and action URLs. Server actions POST back to
      // the same prefixed paths, so the :path* rule covers them.
      {
        source: "/games",
        destination: `${DAILY_GAMES_URL}/games`,
      },
      {
        source: "/games/:path*",
        destination: `${DAILY_GAMES_URL}/games/:path*`,
      },
      // Study (flashcards) — Next.js app with basePath "/study"; its session
      // cookie is scoped to /study, and server actions POST to prefixed paths.
      {
        source: "/study",
        destination: `${STUDY_URL}/study`,
      },
      {
        source: "/study/:path*",
        destination: `${STUDY_URL}/study/:path*`,
      },
      // Chillion (Chicago trivia) — Next.js app with basePath "/chillion".
      // Its Auth.js routes live at /chillion/api/auth and its cookies are
      // scoped to /chillion, so it doesn't touch ScoreMate's root /api/auth.
      {
        source: "/chillion",
        destination: `${CHILLION_URL}/chillion`,
      },
      {
        source: "/chillion/:path*",
        destination: `${CHILLION_URL}/chillion/:path*`,
      },
      // RailRat Pretty View — Vite PWA on Cloudflare Pages
      {
        source: "/RRPrettyView",
        destination: `${RAILRAT_URL}/RRPrettyView/`,
      },
      {
        source: "/RRPrettyView/:path*",
        destination: `${RAILRAT_URL}/RRPrettyView/:path*`,
      },
    ];
  },
};

export default nextConfig;
