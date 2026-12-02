# GitHub Explorer

Search GitHub users, browse their repositories, inspect a repository's details and language breakdown, and bookmark the profiles you want to come back to. Built with React, TypeScript and the public GitHub REST API.

**Live demo:** https://YOUR-APP.vercel.app
**Source:** https://github.com/YOUR-USERNAME/git-explorer

![Search page](screenshots/search.png)

| Profile | Repository |
|---|---|
| ![Profile page](screenshots/profile.png) | ![Repository page](screenshots/repo.png) |

## Features

- **User search** with pagination. The search term and page number live in the URL, so links can be shared and the browser's back button restores the results.
- **Profile page** with followers, following and repository counts, plus a paginated repository list that can be sorted by created, updated, pushed or name, in ascending or descending order.
- **Repository page** with stars, forks, open issues, topics, license and a language breakdown shown as percentage bars.
- **Bookmarks** for users, kept in the browser and still there after a refresh.
- **Loading, error and empty states** on every page, with skeleton loaders on the search and profile pages and a friendly message when GitHub's rate limit is reached.
- **Responsive layout**, checked at phone width.

## Tech stack

| Tool | Used for |
|---|---|
| React + TypeScript (Vite) | UI and type safety |
| React Router | Pages, route params and URL search params |
| TanStack Query | Fetching, caching, loading and error states |
| Zustand (`persist` middleware) | Global bookmarks store saved to `localStorage` |
| Plain CSS | Styling with CSS variables, flexbox, grid and media queries |

## Getting started

```bash
git clone https://github.com/YOUR-USERNAME/git-explorer.git
cd git-explorer
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # type-check and create a production build
npm run preview   # serve the production build locally
```

No API key is needed. The app uses GitHub's public API without authentication.

## Project structure

```
src/
├── api/
│   └── github.ts          # typed GitHub requests and shared request helper
├── component/
│   ├── Pagination.tsx
│   ├── UserCard.tsx
│   ├── UserCardSkeleton.tsx
│   ├── RepoCardSkeleton.tsx
│   └── ProfileSkeleton.tsx
├── hook/
│   └── useDebounce.ts     # written, not wired into the UI yet (see Roadmap)
├── pages/
│   ├── SearchPage.tsx
│   ├── ProfilePage.tsx
│   ├── RepoPage.tsx
│   └── BookmarksPage.tsx
├── store/
│   └── bookmarkStore.ts   # Zustand store with persistence
├── App.tsx                # routes and lazy loading
├── main.tsx               # providers (React Query, Router)
└── index.css
```

## How it works

- **Server state and client state are kept separate.** Data that comes from GitHub (users, repositories, languages) is handled by TanStack Query, which gives caching, loading and error states. Data that belongs to the app itself (bookmarks) lives in a Zustand store.
- **The URL is the source of truth for what the user is looking at.** The search term, page, sort and direction are read with `useSearchParams`. Invalid values (for example `?sort=banana`) fall back to defaults.
- **Query keys include everything the request depends on**, such as `["repos", username, page, sort, direction]`, so each combination gets its own cache entry. Queries use `enabled` so nothing is fetched until there is something to fetch.
- **A single typed `request<T>` helper** in `api/github.ts` handles every call. It turns rate-limit responses (403 and 429) into a readable error message and keeps the individual API functions to a few lines each.

## Performance

These are measured numbers, not estimates.

- **Code splitting.** The Profile, Repository and Bookmarks pages are loaded with `React.lazy` and `Suspense`. The main bundle went from 302.82 kB to 296.59 kB (gzip: 94.99 kB to 93.46 kB). The gain is modest because most of the bundle is shared libraries (React, React Router, TanStack Query). Splitting would matter more with heavy page-specific code.
- **Fewer re-renders.** Profiling the search page with React DevTools showed that every keystroke re-rendered all 10 user cards and the pagination. After extracting a memoized `UserCard`, memoizing `Pagination` and stabilizing its handlers with `useCallback`, only `SearchPage` itself re-renders. Render time per keystroke dropped from about 4 ms to about 1 ms (development build).
- **Caching.** Results are kept for 5 minutes (`staleTime`), so revisiting a search or a profile does not hit the network. This matters because GitHub limits unauthenticated requests.
- **Smooth pagination.** `placeholderData: keepPreviousData` keeps the current page visible while the next one loads, so the list never flashes empty.


## What I learned

- Why the query key must contain every value the request depends on, and what goes wrong when it does not (different searches sharing one cache entry).
- How `staleTime`, `enabled` and `keepPreviousData` change what the user sees while data loads.
- Keeping state in the URL instead of component state, so the back button, refresh and shared links all work.
- When `React.memo` and `useCallback` help: only when a memoized child receives props whose references stay stable. Measuring with the Profiler first showed where the wasted renders were.
- Using a Zustand store for state shared across pages, and `persist` to save it to `localStorage`.
- Writing a typed API layer with a generic helper, and handling unknown data with `string | null` types and fallbacks.

## Limitations

- GitHub allows 60 unauthenticated requests per hour, and search is limited to 10 requests per minute. The app shows a message when the limit is reached.
- GitHub search returns at most 1,000 results, so pagination stops at page 100.
- Bookmarks are stored per browser. There are no accounts.

## Roadmap

- Language and minimum-stars filters using the GitHub Search API
- Search-as-you-type using the `useDebounce` hook
- An error boundary around the routes
- Tests for the API helper and the bookmark store