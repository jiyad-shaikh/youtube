# YouTube Clone

A YouTube-style video site built with Next.js (App Router), React, Tailwind CSS v4 and shadcn/base-ui.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Features

- Home feed with category filter and search (`/?q=...`)
- Watch page with player, like / dislike, Watch later, share, comments, related videos
- **Liked videos**, **Watch later** and **History** pages (shared list UI, searchable, removable, clearable)
- Channels: channel pages (`/channel/[id]`), subscribe/unsubscribe, a **Subscriptions** page (channel filter + their videos) and a sidebar list of subscribed channels
- "Create your channel" dialog: shown when a user without a channel clicks Subscribe, Your channel, Upload video or Go live; the user's own channel lives at `/channel/me`
- Everything personal is stored in `localStorage` (keys `yt:history`, `yt:watch-later`, `yt:reactions`, `yt:subscriptions`, `yt:my-channel`), synced across components and tabs
- Light/dark theme follows the OS setting

## Structure

```
app/                     routes (all statically generated)
  page.tsx               home
  watch/[videoId]/       watch page (+ generateStaticParams / metadata / 404)
  history/  watch-later/  liked-videos/  subscriptions/
  channel/[channelId]/  channel/me/
components/
  layout/                header, sidebar, main-layout
  home/                  home-feed
  channel/               channel-provider (create dialog + gate), channel-layout, subscribe-button, my-channel-page
  subscriptions/         subscriptions-view
  video/                 video-card, video-grid, category-bar
  library/               library-page (shared list UI) + library-views
  watch/                 watch-page, watch-actions, comments, related-videos, ...
  ui/                    shadcn primitives (only the ones in use)
data/videos.ts, channels.ts  sample data (replace videoUrl/thumbnail with real sources)
lib/
  create-store.ts        generic localStorage store (useSyncExternalStore)
  library.ts             history / watch later / reactions API + hooks
  channels.ts            subscriptions + the user's own channel
  share.ts  format.ts  utils.ts
```
