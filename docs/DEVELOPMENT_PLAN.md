# ترقیاتی منصوبہ

## Phase checklist

- [x] Phase 01 — Project initialization
- [x] Phase 02 — Design system and Urdu typography
- [x] Phase 03 — Global layout
- [x] Phase 04 — Homepage
- [x] Phase 05 — Reusable gossip cards
- [x] Phase 06 — Eight gossip rooms
- [x] Phase 07 — Gossip details and comments
- [x] Phase 08 — Create, edit and delete posts
- [x] Phase 09 — Saved posts
- [x] Phase 10 — Search and trending
- [x] Phase 11 — User identity and avatar selection
- [x] Phase 12 — Personal profile
- [x] Phase 13 — Virtual tea wallet
- [x] Phase 14 — Leaderboard and achievements
- [x] Phase 15 — Notifications
- [x] Phase 16 — Settings and supporting pages
- [x] Phase 17 — Animations and micro-interactions
- [x] Phase 18 — Responsive testing and deployment preparation

Phase 01 through Phase 18 implementation and validation are complete locally. Phase 05 delivers the reusable interactive gossip card foundation, shared Local Storage state, persistent votes/reactions/bookmarks, sharing fallback, action menus, local hiding/reporting and locked-post preview dialogs. Phase 06 delivers one reusable room page for all eight rooms, categorized room data, room URL filters, room empty states, original room illustrations and room-specific trending discussions. Phase 07 delivers reusable post details, full safe open-post content, locked detail safety, local discussion comments, replies and validated comment persistence; its outstanding poll, comment-control, related-story and anchor requirements are now closed. Phase 08 adds the shared post overlay, reusable create/edit form, validation, image handling, drafts, preview, publish, ownership checks and local deletion tombstones. Phase 09 adds the shared saved-post route with URL-synced filters, sorting, pagination, locked-post safety and bookmark undo. Phase 10 adds normalized search, URL-synced filters, recent-search history, suggestions and dynamic trending periods. Phase 11 adds stable local identity, six original character avatars and standalone four-step onboarding. Phase 12 adds personal and public profiles, derived statistics, profile tabs, edit profile and privacy-safe identity links. Phase 13 adds the shared tea wallet, migration transaction, idempotent rewards, daily check-in, transaction history and client-side story unlocking. Phase 14 adds centralized reputation rules/caps, deterministic leaderboard ranking, ten persistent achievements and profile integration. Phase 15 adds local notifications with event deduplication, unread/read/mark-all/dismiss behavior and route navigation. Phase 16 adds functional settings, notification categories, reading preferences, hidden-post restoration, local export/reset and complete supporting pages. Phase 17 adds centralized motion tokens, reduced-motion behavior, route-content transitions, original branded error/social assets and targeted visual refinement. Phase 18 adds route/production QA, SEO metadata, Vercel SPA fallback, Node 24 preparation, repository isolation guidance and a deployment guide. Public deployment remains pending user authorization and destination selection.

## Phase 13 — Virtual tea wallet

The wallet is owned by `BaithakProvider`; the header, profile, wallet route, rewards, notifications and unlock dialog all read the same derived balance. The existing mock balance is migrated once into a deterministic `ابتدائی پیالیاں` credit transaction. It is not counted as earned tea and does not trigger a welcome reward. Wallet writes validate positive integer transactions, reject duplicate idempotency keys, preserve the opening record and never allow a negative balance.

`/wallet` provides daily `Asia/Karachi` check-in eligibility, configured activity rewards, transaction filters, completed milestone states and local unlockable stories. Story unlocking writes the debit and unlocked-post record together through the provider; it is a frontend demonstration, not real access control. Existing local milestone records may be reconciled deterministically, but bundled seed posts are public demo fixtures and do not become current-user reputation history.

## Phase 14 — Reputation, leaderboard and achievements

Reputation is derived from persisted local activity using centralized values and caps: eligible non-rumour posts (+5), valid comments/replies (+2), distinct daily check-ins (+1), distinct visited rooms (+1), distinct polls (+1) and earned achievements (+5). Tea spending never changes reputation. Fictional leaderboard scores remain deterministic seed values, while the current user’s rank is derived from local points and is omitted when there is no local contribution.

Ten achievement definitions live in `src/constants/achievements.ts`. Earned records are persistent and reward claims are idempotent; progress is visible on `/profile?tab=achievements` and achievement rewards are granted once per achievement.

## Phase 15 — Notifications

Local events such as daily rewards, profile changes, post publication, story unlocks, reports and achievements create notifications through one provider service. `eventId` deduplication protects rerenders and repeated actions. `/notifications` supports all/unread filters, Urdu date groups, navigation, read state, mark-all-read and dismissal. The header badge derives from unread local records. There is no push service, server delivery, cross-device sync or guaranteed atomicity across simultaneous tabs.

## Phase 13–15 verification

The focused suite `tests/phases-13-15.spec.ts` covers opening-balance migration, daily reward idempotency, wallet persistence, story unlocking, poll persistence, comment controls and reporting, deterministic leaderboard/achievement progress and notification read state. The full browser suite and production build remain the release checks. Phase 16–18 have now been implemented and are covered by `tests/phases-16-18.spec.ts`.

## Phase 16 — Settings and supporting pages

`/settings` now reuses the existing identity editor and provider state for notification category preferences, reading text size, comfortable spacing and reduced motion. Notification category switches affect only future eligible local events; rewards, achievements and transactional toasts still complete, while existing notifications remain intact. The root document receives the selected reading/motion data attributes so the typography and motion tokens apply consistently across routes.

The settings route also lists hidden posts with `واپس دکھائیں`, clears only the current user’s search history after confirmation, downloads a schema-versioned local JSON export through browser APIs and offers an explicit scoped reset. Reset removes only `STORAGE_KEYS` owned by Baithak, never calls `localStorage.clear()`, preserves immutable seed files and reloads the homepage after successful removal. `/about`, `/guidelines`, `/contact`, `/privacy` and `/terms` are complete Urdu informational pages. Contact feedback is saved or copied locally and never claims delivery. Unknown routes use the custom `یہ کون سی گلی ہے؟` page and original `public/illustrations/not-found.svg` artwork.

## Phase 17 — Motion and visual refinement

Motion tokens live in `src/styles/tokens.css`: fast 120–150ms interaction timing, standard 200–220ms, moderate 300ms, slow 500ms, celebration 800ms and ambient 3000ms, with centralized easing values. Global CSS includes route-content fade/translate, gentle steam/celebration utilities and a reduced-motion override. The OS `prefers-reduced-motion` media query always disables nonessential motion, and the user setting adds the same override through `data-reduced-motion`.

Existing card/button/dialog transitions reuse the motion tokens; no animation library was added and no transaction waits for animation. The visual refinement keeps the warm cream, chai-brown, mustard, green and orange direction, adds the original parrot 404 illustration, favicon and social-preview artwork, and leaves the three-column responsive architecture intact. The Phase 16–18 tests capture settings and supporting-page review artifacts; the existing phase screenshots remain the broader visual audit set.

## Phase 18 — QA and Vercel preparation

Production metadata now includes the Urdu title/description, theme colour, favicon, Open Graph and Twitter preview paths. `vercel.json` provides a Vite SPA fallback to `index.html`; no API/serverless functions or environment variables are required. `.nvmrc` and `package.json` target Node `24.x`, which is supported by Vercel at the time of this implementation. `docs/DEPLOYMENT.md` contains repository isolation, preview smoke-test and manual Vercel import instructions. No Git remote, personal repository, Vercel project or public URL was created from this workspace.

QA commands are `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e` and `npm audit --omit=dev`. Browser coverage includes 41 previous tests plus the five Phase 16–18 tests. The project remains a frontend-only local-data demonstration; no production-grade authentication, moderation, push delivery, server access control, cross-device sync or financial ledger is claimed.
