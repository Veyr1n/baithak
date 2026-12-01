# بیٹھک design system

Phase 02 establishes the visual and interaction foundation for بیٹھک. The design direction is based on the supplied references: warm Pakistani textile pattern language, illustrated chai/tableware, expressive Urdu calligraphy, friendly fictional characters and a welcoming community-room atmosphere.

The product UI stays readable and calm. Vivid magenta, coral and yellow are reserved for decorative SVG accents and reference-led moments; the application surfaces use cream, brown, mustard and green as the primary working palette.

## Token architecture

Tokens live in `src/styles/tokens.css` and are exposed to Tailwind through `tailwind.config.ts`.

### Primitive tokens

- Colours: chai brown `#855331`, dark brown `#62401F`, mustard `#FFB52E`, green `#29865C`, page cream `#FAF1E2`, card cream `#FFFBF4`, muted cream `#F0E6D5`, border `#E6D8C5`, primary text `#35251C`, secondary text `#62442C`, muted text `#887664`, disabled text `#C5B9A8`, rumour orange `#E88136`, neutral grey `#8B8780`, debunked red `#C93D35`.
- Spacing: `0`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl` map to 0, 4, 8, 12, 16, 24, 32, 48, 64 and 80px.
- Typography: display 40/80, heading 1 32/64, heading 2 26/52, heading 3 22/44, title large 20/40, body large 18/36, body 16/32, body small 14/28 and caption 12/24.
- Radius: `xs` 4px, `sm` 8px, `md` 12px, `lg` 16px, `xl` 24px and `full` 9999px.
- Elevation: no shadow, warm small shadow, warm medium shadow and warm large shadow.

### Semantic mappings

- `background-page` → cream page background.
- `background-surface` → warm card/input surface.
- `background-muted` → subdued fields, skeletons and secondary surfaces.
- `background-brand` → chai brown brand areas.
- `text-primary`, `text-secondary`, `text-muted`, `text-disabled` → readable text hierarchy.
- `border-default` → warm neutral border; `border-focus` → traditional green focus border.
- `action-primary` → green; `action-secondary` → mustard; `action-brand` → chai brown.
- `status-success` → green; `status-warning` → orange; `status-neutral` → grey; `status-error` → red.

The proposed palette is used as supplied. Foreground tokens are adjusted per surface: dark brown is used on mustard and orange, while white is used only where contrast supports it on green, brown and red.

### Component mappings

Component tokens cover button backgrounds and foregrounds, input borders, card surface/border/shadow and the four gossip badge subtle backgrounds. Components use semantic Tailwind classes instead of repeating raw colour values.

## Urdu typography

The following local assets are bundled in `public/fonts/`:

- `NotoNastaliqUrdu-Variable.ttf`
- `NotoNaskhArabic-Variable.ttf`
- `NotoNastaliqUrdu-OFL.txt`
- `NotoNaskhArabic-OFL.txt`

Both font families were obtained from the Google Fonts source repository and are distributed under the SIL Open Font License 1.1. The license files are retained beside the font assets. CSS uses `font-display: swap`, local fonts first, and Tahoma/Arial/system fallbacks after them.

Nastaliq is used for expressive headings and Urdu-forward content. Naskh is used for controls, labels, helper text and denser interface copy. Containers use automatic height, generous tokenized line heights and no Urdu letter spacing. Email fields use `dir="ltr"`; other fields remain RTL by default.

## Components

### Core controls

- `Button`: `primary`, `secondary`, `brand`, `outline`, `ghost`, `destructive`; `small`, `medium`, `large`; loading, disabled, full width, start icon, end icon and native button props.
- `IconButton`: `default`, `subtle`, `outline`, `destructive`; three sizes; accessible Urdu label, tooltip title and loading state.
- `Input`: label, placeholder, helper/error, required, disabled, read-only, start/end icons and RTL/LTR direction.
- `Textarea`: label, helper/error, controlled/uncontrolled value, max length, character count, auto-resize and disabled state.
- `Select`: native accessible select with label, helper/error, placeholder, options and viewport-safe browser dropdown behaviour.
- `FilterChip`: default, selected, disabled and removable states with optional icon.
- `StatusBadge`: `شغل`, `افواہ`, `پکی خبر`, `جھوٹ نکلی`, plus independent `گرما گرم`, `اندر کی بات` and `نئی بات`; subtle/solid tones and small/medium sizes.
- `CategoryChip`: typed connection to all eight `GOSSIP_ROOMS`, selected state, icon and click behavior.

### Content and feedback

- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`: default, elevated, interactive, outlined and highlighted variants.
- `Avatar`: XS through 3XL sizes, image fallback, initials, anonymous identity, fictional character identity and status indicator.
- `VoteControl`: controlled positive/zero/negative counts, neutral/up/down selection, disabled/loading state, vertical/horizontal layout and callback.
- `ReactionControl`: six Urdu reactions, icon, count, selected/disabled state and callback.
- `Dialog`: RTL modal with accessible title/description, overlay closing, Escape handling, focus trap, focus restoration, scroll locking and mobile-safe sizing.
- `ToastProvider`/`useToast`: success, error, warning and information toasts with automatic/manual dismissal and live announcements.
- `EmptyState`: optional illustration, Urdu heading/description and CTA.
- `Spinner`, `Skeleton`, `TextSkeleton`, `AvatarSkeleton`, `CardSkeleton`, `ListSkeleton`: loading states with reduced-motion support.
- `InlineAlert`: success, information, warning and error messages with icon plus text.

### Utility controls

`Checkbox`, `Radio`, `Switch`, `Divider`, `Tooltip`, `Tabs`, `CharacterCounter` and `FormField` are available under `src/components/ui/`.

## Decorative asset inventory

Original lightweight SVG assets are stored in `public/patterns/`:

- `floral-border.svg` — horizontal textile-inspired floral band.
- `section-divider.svg` — restrained floral/wave divider.
- `corner-ornament.svg` — corner vine and flower ornament.
- `wave-divider.svg` — green and cream wave with mustard details.
- `chai-cup-placeholder.svg` — simple chai cup graphic placeholder.

`DecorativePattern` maps these assets and marks them `aria-hidden` with pointer events disabled. They are decorative placeholders, not final illustration art.

## Showcase

During development, open `/design-system`. It is conditionally registered only when Vite is running in development mode, so production builds use the custom not-found experience for that development-only route. The showcase includes live interactions for buttons, filters, dropdowns, inputs, tabs, votes, reactions, dialogs and toasts without touching Local Storage.

Usage example:

```tsx
<Button variant="primary" startIcon={<Sparkles aria-hidden="true" />}>
  کچھ سنانا ہے؟
</Button>
```

## RTL and accessibility rules

- `html[dir="rtl"]` remains the document direction.
- Layout utilities use logical `start`/`end`, `ps`/`pe` and `ms`/`me` properties.
- Buttons and controls have visible focus styles and practical 40–48px touch targets.
- Inputs have associated labels and helper/error descriptions.
- Dialogs use `role="dialog"`, `aria-modal`, labelled title/description, Escape closing and focus management.
- Toasts and status changes use live regions and never rely on colour alone.
- Decorative images are hidden from assistive technology.
- Reduced-motion media preferences disable spinner/skeleton motion and shorten transitions.
- Long Urdu and mixed-language content is allowed to wrap; Latin-only values can opt into LTR direction.

## Responsive behavior

Tailwind breakpoints are configured for 360px, 640px, 768px, 1024px, 1280px, 1440px and 1920px. The showcase uses wrapping grids and full-width controls on narrow screens. The responsive three-column application layout is implemented in the global shell and collapses into the mobile navigation pattern at narrower widths.

## Known limitations

- Final illustrated avatars, chai illustrations and brand artwork are not complete; current avatars use named colour fallbacks and the chai SVG is explicitly a placeholder.
- Browser visual inspection is now covered by Playwright at 360, 390, 768, 1024, 1440 and 1920px viewport widths. The screenshots are stored in `test-artifacts/` for local review.
- The feed uses fictional local seed data and client-side preview interactions; backend synchronization, authentication and durable post mutations remain out of scope.

## Phase 03 global layout rules

The reusable website shell is composed in `src/components/layout/AppLayout.tsx`:

`DecorativeTopBorder → AppHeader → NavigationSidebar + MainContent/Outlet + SupportingSidebar → AppFooter → MobileNavigation`

- Desktop uses a CSS Grid shell with the primary navigation on the right, flexible content in the centre and supporting cards on the left under RTL direction.
- The navigation column is available from the small-desktop breakpoint; the supporting column is added at the wider desktop breakpoint.
- Tablet and mobile use the central content with a compact header, a bottom navigation bar and accessible room/menu drawers.
- The document scrolls naturally; the footer remains in normal flow and mobile navigation reserves bottom space including the device safe area.
- AppLayout accepts future `showSupportingSidebar` and `wideContent` variants without creating separate room layouts.

### Layout components

`AppLayout`, `AppHeader`, `AppFooter`, `DecorativeTopBorder`, `NavigationSidebar`, `NavigationItem`, `SupportingSidebar`, `MainContent`, `MobileNavigation`, `RoomNavigationDrawer` and `ProfileMenu` are reusable layout primitives. `TeaBalanceIndicator`, `NotificationIndicator`, `TrendingTopicsCard` and `LeaderboardPreview` are shared data-backed supporting components.

### Navigation styling and behavior

Navigation definitions and route builders live in `src/constants/navigation.ts`. Room labels and IDs remain sourced from `GOSSIP_ROOMS`. Active `NavLink` items use mustard selection surfaces, contrasting text and an icon/weight change so the state is not communicated by colour alone. Search trims its query and navigates to `/search?q=...`; tea balance, notifications, profile menu, trending and leaderboard links use the planned routes.

### Mobile behavior

Below the large breakpoint, persistent sidebars are hidden. The bottom navigation provides صحن، کمرے، کچھ سنانا ہے؟، محفوظ and میرا ڈیرہ. The room action opens `RoomNavigationDrawer`, which reuses the same eight-room configuration as desktop. The header menu opens the same drawer with main navigation included. Dialog focus management, Escape handling, background scroll locking and route-change closing apply to both drawers.

Phase 03 does not include search implementation, wallet transactions, notification generation or authentication. Phase 04 adds the homepage feed and its reusable preview-card foundation on top of the shell.

## Phase 04 homepage and feed rules

The homepage route `/` renders the `صحن` experience inside the existing `AppLayout`. `HomePage` owns the seed feed state and composes `HomeWelcome`, `CreatePostEntry`, `FeedToolbar` and `GossipFeed`; it does not recreate the global header, navigation or footer.

### Seed data and domain contracts

- `src/data/posts.json` contains 32 fictional Urdu posts: four posts for each of the eight existing gossip rooms.
- `src/data/users.json` keeps author identity separate from post records. Posts reference users by ID and can be anonymous.
- `Post` now carries `province`, `city`, optional `excerpt`, optional `unlockCost`, optional `optionalImage`, `anonymous`, tags and reactions while preserving the Phase 03 room/classification contract.
- All content, people, places and illustrations are fictional or original lightweight SVG work. No supplied reference image is copied into the application.

### Toolbar state, filtering and ordering

`useFeedFilters` serializes `sort`, `type`, `province` and `locked=true` into the URL. Invalid values fall back to safe defaults, and reset removes feed parameters. `filterAndSortPosts` is a pure utility: classification, province and locked-only filters are applied before ordering. `latest` sorts by timestamp; `trending` uses the deterministic score `voteScore + commentCount × 2`, with date and post ID as stable tie-breakers.

The location selector includes all Pakistan plus Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, Islamabad Capital Territory, Gilgit-Baltistan and Azad Jammu and Kashmir. Province selection filters the fictional cities represented by the seed posts.

### Post preview variants

`PostPreviewCard` is the shared post foundation. It provides room/user/time metadata, classification and independent status badges, title/read-more navigation to `/posts/:postId`, responsive voting, comments and disabled preview footer actions. `LockedPostPreview` exposes only a safe preview, shows the fictional unlock cost and never renders the hidden story or deducts tea. The feed is paginated at eight posts per page; `مزید باتیں سنیں` appends the next page without duplicate records and filter changes reset the page.

Loading, empty and error paths use the existing `CardSkeleton`, `EmptyState` and `InlineAlert` components. The current local seed source is synchronous, so the loading path is a reusable future-ready boundary rather than a simulated delay.

### Responsive and browser QA

At desktop widths, the feed stays in the center column beside the existing supporting and navigation sidebars. At tablet/mobile widths, the shell switches to the compact header and bottom navigation; voting changes from a vertical control to a horizontal control and the feed cards keep their RTL reading order. Playwright covers RTL document direction, feed counts, sorting, classification/location filters, reset, pagination, post/create/invalid-route navigation, and horizontal-overflow checks. `npm run test:e2e` also captures the responsive review screenshots under `test-artifacts/`.

Phase 04 intentionally does not implement post detail content, comments, real create-post submission, room pages, authentication or backend persistence; those remain later-phase work.

## Phase 05 persistent gossip-card interaction rules

Phase 05 extends `PostPreviewCard` and `LockedPostPreview` into the shared interactive gossip-card foundation used by the homepage and ready for future room, saved, search and profile feeds. The card does not become one large clickable control; titles/comments remain links and actions remain semantic buttons.

### Shared interaction architecture

`BaithakProvider` is the single source of truth. `useBaithak` exposes the current fictional user ID, post interaction lookup, derived vote/reaction values, save/hide/report actions and a `persistenceAvailable` status. Cards do not keep vote, reaction, save or hide state locally. All records include `postId` and `userId`, so changing fictional users keeps their interaction collections separate.

The persisted interaction record is `{ postId, userId, vote, reactionId, savedAt, hiddenAt }`. Vote `0`, null reaction/save/hide timestamps and missing records represent a neutral interaction. Immutable updates remove empty records, and a browser `storage` listener refreshes interaction/report state from other tabs when available.

### Local Storage and validation

- `baithak:v1:user-preferences` preserves the existing preference contract.
- `baithak:v1:saved-posts` remains synchronized as a backwards-compatible saved-post projection.
- `baithak:v1:post-interactions` stores validated vote, reaction, saved and hidden records.
- `baithak:v1:post-reports` stores validated local report records.

The interaction service validates array roots, post IDs, user IDs, vote values, reaction IDs, report reasons and timestamps. Duplicate `(userId, postId)` interaction/report records are removed; unknown seed post IDs are ignored. Corrupt JSON is safely reset by the existing storage service. If browser storage cannot be used, interactions remain in memory and the homepage displays an Urdu warning instead of claiming durable persistence.

### Voting and feed ordering

Each card uses one vote state per fictional user. Neutral → up is `+1`, neutral → down is `-1`, clicking the selected direction returns to neutral, and switching direction changes the seed score by two. The displayed score is always `post.voteScore + currentUserVote`; the seed value is never mutated. Selected up/down states use semantic green/red treatments, `aria-pressed`, and Urdu labels.

Trending keeps the Phase 04 formula `voteScore + commentCount × 2`, substituting the displayed current-user vote score. The active feed re-applies the deterministic ordering immediately after an interaction; pagination is not reset and the visible page size remains eight.

### Reactions

The compact `ReactionPicker` shows the two most popular reaction counts and opens all six `ReactionControl` options: `اچھا جی؟`, `حد ہو گئی!`, `چائے لاؤ`, `توبہ توبہ`, `دال میں کچھ کالا ہے` and `بس بھی کریں`. A user has one selection per post. Selecting the same reaction removes it; selecting a different reaction subtracts the old derived increment and adds the new one. Seed counts remain immutable, and the picker supports click, keyboard focus, arrow/Home/End navigation, Escape, outside-click dismissal and viewport-aware top/bottom placement.

### Save, share and action menu

Bookmarks derive from the same interaction record and use the existing toast system. Save/remove messages include an Undo action where appropriate. Sharing uses the current origin plus `/posts/:postId`; native Web Share is preferred, then clipboard copying, then a selectable URL dialog. Native-share cancellation is silent. Locked posts share only their title and URL. A local post is not presented as globally available because there is no backend.

`PostActionMenu` is route-aware, RTL-aligned and keyboard navigable. Another user’s post offers save, share, hide and report. The current user’s post offers edit, save, share and a visibly unavailable Phase 08 retract item. Edit navigates to `/posts/:postId/edit`; unfinished delete/retract actions do not claim success.

### Hiding, reports and locked previews

Hide records are removed before feed filtering and pagination, then an Undo toast restores them through the same shared state. `ReportPostDialog` uses the existing Dialog, Radio and Textarea components, validates a reason and the 300-character optional detail field, requires detail for `کوئی اور وجہ`, stores one local report per user/post, and explicitly says the report is only saved on this device.

`UnlockPostDialog` reads the provider-owned fictional tea balance, shows the required and proposed remaining cups, and enables confirmation only when the balance is sufficient. A successful unlock records one idempotent debit and unlocked-post ID; insufficient balance gives explicit feedback and the hidden story remains absent until the local unlock succeeds. Anonymous posts continue to show only `گمنام گپ باز`; frontend-only seed data cannot provide real anonymity or access control.

### Browser and visual verification

The original five homepage tests remain passing. Phase 05 adds focused Playwright coverage for vote transitions/refresh, reaction selection/change/removal/refresh, bookmark persistence/removal, menu keyboard dismissal, hide/Undo, report validation/persistence/duplicates, share fallback, locked safety, mobile controls, console/page errors and overflow. Review artifacts are stored in `test-artifacts/` for standard, upvoted, downvoted, selected-reaction, open-picker, saved, menu, report-dialog, locked-dialog and mobile-card states.

Phase 05 intentionally did not implement create/edit/delete mutations, the saved-post screen, wallet deductions, authentication, backend moderation or real access control; the room and detail foundations are now covered by Phases 06–07.

## Phase 06 room interface rules

All eight gossip rooms use the same `RoomPage` composition at `/rooms/:roomId`. Room identity is centralized in `src/data/rooms.json` and typed by `Room`/`RoomSubcategory`: stable room IDs, Urdu title, tagline, description, icon reference, original local SVG illustration, decorative accent and stable subcategory IDs. `NavigationSidebar`, the mobile room drawer, breadcrumbs and the supporting sidebar consume this same configuration.

The room page applies filtering in this order: seed posts → current-user hidden posts → room → optional `subcategory` → global `sort`, `type`, `province` and `locked` filters → deterministic ordering → eight-post pagination. `useRoomFilters` preserves the room topic while changing global filters and serializes valid state such as `/rooms/weddings?subcategory=baraat&sort=trending&province=punjab`. Unknown subcategories are removed from the URL, and reset/back/forward/refresh remain native router state transitions.

Each room header derives post count, distinct fictional participants and trending count from the visible room dataset. The room CTA carries `room` and, when selected, `subcategory` to the planned create route. Room-specific empty states distinguish an entirely quiet room from a topic with no posts. The supporting sidebar swaps the global topics card for up to five real links from the active room while retaining the shared leaderboard.

`public/illustrations/` contains eight original, lightweight SVG illustrations using the Baithak chai-brown, mustard, green, cream and orange palette. They are decorative, have empty accessible alternatives in the UI and do not copy the supplied reference artwork. The room seed layer expands the original records to 64 fictional posts, eight per room, while preserving all existing post IDs and Phase 05 interaction compatibility.

## Phase 07 post detail and discussion rules

`PostDetailPage` is the reusable `/posts/:postId` route. Open posts render their full safe `content`, metadata, classification/trending status, vote controls and the shared `PostActionBar`. Locked posts render `LockedPostPreview` and `UnlockPostDialog` only; their hidden `content` is never mounted in the DOM until a successful local wallet unlock.

The detail page adds a local discussion thread using `CommentThread` and `CommentComposer`. Seed discussions provide deterministic fictional context; new comments and one-level replies are authored by the current fictional user, trimmed and limited to 500 characters. The `baithak:v1:comments` Local Storage key is validated against known post/user IDs, merged with the seed discussion layer, sorted by creation time and refreshed through browser storage events. Displayed comment counts include local additions without mutating seed data.

The Phase 07 completion checkpoint is now closed. Optional fictional polls are attached to eight posts and use immutable seed counts plus one persistent local vote per poll. Comments support newest/oldest/top sorting, local voting, own-comment editing, deletion placeholders that preserve replies, duplicate-safe reports and stable `#comment-*` anchors. Related stories match room, subcategory and tags while excluding hidden/deleted records and never exposing locked content. The later phases still remain frontend-only: no authentication, moderation backend, wallet settlement or server synchronization is implied.

### Phase 06–07 verification

Playwright covers all eight room routes, eight-post room counts, topic/global URL filtering, create CTA parameters, open detail content, local comment reload persistence, replies, unknown post handling, locked-content safety, mobile room overflow and desktop review artifacts under `test-artifacts/phase06-*` and `test-artifacts/phase07-*`.

## Phase 08 post creation, editing and deletion rules

Before implementing the editor, the existing Phase 07 surface was verified. Post details, open/locked content, comments and one-level replies are present. The previously missing community polls, comment voting/sorting/editing/deletion/reporting, related stories and comment anchors were completed in the Phase 13–15 checkpoint without changing the shared post overlay architecture.

### Shared post source and persistence

`BaithakProvider.availablePosts` is the single displayed post collection. `applyPostOverlays` starts with immutable seed posts, appends validated locally created posts, applies the latest validated edit per post ID and removes deleted IDs as tombstones. Homepage, room feeds, post details, room support cards and saved posts consume this merged collection, so a local publish/edit/delete cannot appear only on one route. Existing interactions and comments continue to key by the stable post ID; deleted posts remain inaccessible while their local records are retained rather than rewritten.

The new versioned keys are:

- `baithak:v1:created-posts` — current fictional user’s validated local posts.
- `baithak:v1:post-edits` — validated editable fields and `updatedAt`, preserving the original post ID.
- `baithak:v1:deleted-posts` — validated post-ID tombstones.
- `baithak:v1:post-drafts` — one validated draft for the current fictional user.

Records are normalized on read, duplicate IDs are discarded, invalid rooms/subcategories/classifications/images are ignored and storage failures fall back to memory with a visible warning. The app does not claim backend persistence, real authentication, global anonymity or cross-device availability.

### Reusable editor workflow

`PostEditorForm` is shared by `/create` and `/posts/:postId/edit`. It keeps room and dependent subcategory selection consistent, allows only `شغل`, `افواہ` and `پکی خبر`, validates the Urdu title/story limits, supports optional province/city, keeps the anonymous switch visual while retaining ownership, and shows the required privacy/guidelines notice. Image input accepts one JPEG, PNG or WebP file up to roughly 2 MB, previews it locally, removes/replaces it, and compresses it before local persistence without object URLs.

Create supports safe `room`/`subcategory` query preselection, a draft restore/new choice, an unsaved-changes dialog, a non-interactive preview and a stable local ID. Successful publish clears the draft and shows the success actions; repeated publish clicks are guarded. Edit is limited to the current fictional author, preserves the post ID, creation time, comments and interactions, updates `updatedAt` and exposes `ترمیم شدہ`. Local created posts can be deleted through the confirmation dialog; seed posts remain non-destructively available while seed content can still receive an edit overlay for ownership-compatible testing.

### Visual and browser verification

Playwright covers create validation, room-dependent topics, anonymous publishing, draft restoration, unsupported images, edit ownership, delete confirmation/tombstone refresh, saved retrieval, filters, sorting, locked safety, bookmark removal/Undo and responsive overflow. Phase 08/09 review artifacts include `phase08-create-empty.png`, `phase08-create-completed.png`, `phase08-create-preview.png`, `phase08-publish-success.png`, `phase08-edit-form.png`, `phase08-delete-dialog.png`, `phase09-saved-empty.png`, `phase09-saved-filters.png` and `phase09-saved-mobile.png` in `test-artifacts/`.

## Phase 09 saved-post rules

`/saved` reuses `GossipFeed` and `PostPreviewCard`, with a shared `savedPosts` interaction projection and original `savedAt` metadata. The page header reports the actual visible saved count and the screen supports classification chips, all eight rooms, locked-only filtering, recently saved/earliest saved/latest/popular sorting, URL state (`room`, `type`, `sort`, `locked`), reset, eight-item pagination and `مزید محفوظ شدہ باتیں دیکھیں`. Removing a bookmark updates the collection immediately and offers `واپس لائیں`; Undo restores the same saved timestamp.

Hidden and deleted/missing posts are excluded from the normal saved collection, although hidden interactions remain stored. Locked posts remain safe previews and never render their private story. The collection and filtered empty states use the specified Urdu copy and route actions. Saved state remains local to the current fictional user and the browser.

At the end of Phase 09, search/trending expansion, user identity/profile work, wallet, notifications, settings, animations and deployment remained later checklist phases; Phases 10–12 now cover the first three items.
## Phase 10 search and trending rules

`/search` is the shared search surface for the homepage header, search landing state and filtered results. The URL contract is `q`, `room`, `type`, `province`, `sort` and `locked`; invalid values are discarded and valid state survives refresh/back/forward. Search accepts Urdu, Arabic, English and mixed-language input, caps queries at 200 characters and only commits non-empty queries on Enter or the search button. `SearchSuggestions` combines matching room/subcategory/public-author suggestions, popular topics and the current fictional user’s recent history. History is stored per user in `baithak:v1:search-history`, deduplicated after Unicode normalization, capped at ten records and supports individual removal and clear-all.

`normalizeSearchText` applies Unicode NFKC, removes combining marks, maps common Urdu/Arabic yeh and kaf variants, lowercases English, replaces punctuation with spaces and collapses whitespace. `searchPosts` searches visible shared posts across title, excerpt, unlocked content, room, subcategory, public author, tags and location. Locked content is never searched or revealed; anonymous posts never expose an author identity. Hidden/deleted posts are excluded through `availablePosts`, and all results reuse `GossipFeed`/`PostPreviewCard`.

Relevance is deterministic: exact title matches rank first, followed by title containment, title-word matches, room/subcategory, excerpt, content, tags/location and stable timestamp/post-ID tie-breakers. `latest` uses timestamp ordering and `trending` reuses `voteScore + displayedCommentCount × 2`. Search results paginate at eight items with the required Urdu result, empty, no-match and reset states.

`/trending` defaults to all-time because the fictional seed data is fixed. Today uses the local calendar day; week and month use rolling seven- and thirty-day windows. The room filter and period chips derive from the same visible shared post collection and local interactions, with stable score/date/ID ordering. Homepage and room trending sidebars now use this dynamic ranking service rather than a disconnected static list.

## Phase 11 local identity and onboarding rules

The current fictional user has a stable internal ID and a validated `LocalUserProfile` persisted at `baithak:v1:profile`. The profile contains nickname, character ID/avatar, bio, optional province/city, joined timestamp and `onboardingCompleted`. `BaithakProvider.currentUser` is derived from this profile, so the header, profile menu, post composer, post cards, details and comments display the same identity without changing ownership keys. Anonymous posts remain anonymous.

`/welcome` is a standalone four-step onboarding flow: welcome, character selection, nickname, and optional location/bio. It has six original local SVG character avatars, keyboard-accessible radio selection, nickname validation (2–30 characters, no control characters), optional Pakistan location fields and an explicit browse-without-onboarding path. No authentication, GPS or remote profile service is implied. Profile writes preserve the stable user ID and show a storage warning if persistence is unavailable.

## Phase 12 profile rules

`/profile` is the current user’s personal profile; `/users/:userId` is a privacy-safe public profile for seed and local users. The personal page derives post, comment, tea-balance and reputation statistics from shared state, never invents unsupported rank/rewards, and exposes posts, comments, saved and achievements tabs. Personal post entries exclude deleted posts, comments link to `/posts/:postId#comments`, saved entries reuse the shared saved preview, and the achievements tab renders persistent local progress and earned records. Wallet, leaderboard and settings quick links are functional.

The edit-profile dialog reuses character/location controls and preserves the stable ID. Public profiles exclude anonymous authors, hidden/deleted/private/local-only information and current-user details; unknown users receive the shared Urdu empty state. Identity links point to `/profile` for the current user and `/users/:userId` for known public seed users.

### Phase 10–12 verification and bounded gaps

Focused Playwright coverage verifies search history/clear, URL filters, locked-content safety, trending period and room filters, onboarding persistence/validation, profile tabs/statistics, edit-profile persistence, public-profile privacy and responsive review screenshots. The full suite remains local-only and does not claim authentication, server synchronization or real anonymity. Phase 07 verification now also covers polls, comment voting/sorting/editing/deletion/reporting, reply preservation, related stories and comment anchors. Phase 13–15 verification covers wallet migration/rewards/unlocking, deterministic reputation/achievements and notification read state.

## Phase 13 — Virtual tea wallet

`BaithakProvider.wallet` is the only balance source. `TeaBalanceIndicator`, `/wallet`, profile statistics, `UnlockPostDialog`, achievement rewards and notification events all consume the same derived balance. The migration reads the existing mock balance from `src/data/layout-user.json` and creates one deterministic credit transaction with reason `ابتدائی پیالیاں`; the migration is not earned tea and is not replayed on refresh.

The wallet configuration in `src/constants/rewards.ts` defines welcome/profile/post/comment/poll/check-in/achievement rewards. Once-only actions use stable idempotency keys. `baithak:v1:tea-wallet` contains opening balance, validated transactions, reward claims and unlocked post IDs; companion keys are maintained for the requested storage surface. The daily check-in uses the `Asia/Karachi` calendar day. Wallet values are fictional cups only, never money or cryptocurrency. Local Storage is not a secure ledger and cannot guarantee atomic writes across simultaneous tabs.

The `/wallet` route shows balance, earned/spent totals, daily eligibility, reward opportunities, transaction filters and unlockable stories. A locked story remains a safe preview until a successful debit; a second unlock is rejected, and insufficient balance is explicit. This is client-side demo gating, not security or real entitlement control.

## Phase 14 — Reputation, leaderboard and achievements

Reputation configuration is centralized in `src/constants/reputation.ts`. The deterministic formula is: eligible non-rumour post +5, valid local comment/reply +2, distinct daily check-in +1, distinct visited room +1, distinct poll participation +1 and earned achievement +5. Caps are five posts, ten comments, thirty daily check-ins, eight rooms and eight polls. Tea spending has no effect on reputation, reports and repeated toggles award neither points nor tea, and bundled seed posts are treated as public fixtures rather than current-user history.

`/leaderboard` preserves deterministic fictional seed scores and inserts the current local score only when there is actual local contribution. `/profile?tab=achievements` renders ten configured achievements with progress bars, earned state, reward amount and a dialog using the shared UI primitives. Earned achievement records and their +3 tea rewards are persisted independently and guarded by `achievement:{userId}:{achievementId}` claims. Existing local records may be reconciled once; unsupported historical activity is not invented.

## Phase 15 — Local notifications

Notification creation is centralized in `src/services/notification.service.ts` and the provider. Daily rewards, profile completion/update, post publication, successful story unlocks, post/comment reports and achievement unlocks create local events. Every event has a deterministic `eventId`, and normalized records are deduplicated and capped at 100. `/notifications` groups records by local date, filters all/unread, navigates to targets, marks records read, marks all read and dismisses records. The header badge is derived from unread records rather than a separate counter. There is no push delivery, backend inbox or cross-device notification state.

### Phase 13–15 QA artifacts

The focused browser coverage is in `tests/phases-13-15.spec.ts` and includes screenshots for wallet migration/check-in, unlocked story detail, poll participation, leaderboard, achievements and unread/read notifications. `npm run typecheck`, `npm run lint` and `npm run build` are required checks alongside the full Playwright suite. Phase 16–18 coverage is in `tests/phases-16-18.spec.ts` with separate settings, metadata and supporting-page screenshots.

## Phase 16 — Settings and supporting pages

`/settings` reuses `BaithakProvider`, `EditProfileDialog`, `Switch`, `Dialog`, `Card` and the existing design tokens. The page contains identity links, notification master/category preferences, reading text size, comfortable line spacing, reduced motion, hidden-post restoration, search-history clearing, local JSON export, scoped reset and links to the informational pages. Notification categories affect only future eligible events; they do not delete history, cancel rewards or suppress transactional toast feedback. Reading preferences are applied through root `data-*` attributes and token overrides rather than component-specific font hacks.

The export schema includes `application`, `schemaVersion`, `exportedAt`, current user ID, profile, preferences, created posts, draft, local comments/interactions, saved/hidden records, wallet, achievements, notifications and reports. Reset removes only the versioned keys in `STORAGE_KEYS`, never calls `localStorage.clear()`, keeps immutable seed data and reloads the home route only after every removal succeeds. `/about`, `/guidelines`, `/contact`, `/privacy` and `/terms` are complete Urdu pages. Contact feedback can be saved or copied locally but never claims delivery. Unknown paths use a custom 404 with original parrot/sign artwork; known missing room/post/user routes retain their dedicated not-found experiences.

## Phase 17 — Motion and visual refinement

Motion tokens are centralized in `src/styles/tokens.css`: fast, standard, moderate, slow, celebration and ambient durations with standard/emphasized easing. `src/styles/global.css` provides route-content fade/translate, gentle steam and celebration utilities, and a `data-reduced-motion` override. The system `prefers-reduced-motion` media query always wins over decorative motion, and the user setting applies the same rule locally. No animation library was added; existing card, button and picker transitions reuse the token durations and no business transaction waits for animation.

The visual refinement preserves the cream/chai-brown/mustard/green/orange direction, adds an original `public/illustrations/not-found.svg`, `public/favicon.svg` and 1200×630 `public/social-preview.svg`, and keeps responsive RTL layout, touch targets and safe locked previews. The Phase 16–18 screenshots are separate from earlier functional artifacts and do not replace the broader prior visual review set.

## Phase 18 — Quality assurance and Vercel preparation

`index.html` now contains Urdu title/description, theme colour, favicon, Open Graph and Twitter metadata. `vercel.json` adds the React Router SPA fallback, and `.nvmrc` plus `package.json` target Node `24.x`. `docs/DEPLOYMENT.md` records the Vercel Vite settings, Node compatibility decision, repository isolation procedure, preview smoke test and the boundary between deployment readiness and actual publication. No Git remote, Vercel project, domain or public deployment was created.

The final local checks are lint, typecheck, production build, Playwright regression, audit and production preview smoke testing. Browser tests cover all registered public routes, local persistence journeys, supporting pages, settings, preferences, hidden-post restoration, export/reset, metadata and the custom 404. Local Storage remains origin-specific and is not a secure ledger, backend moderation service, push inbox or cross-device database.
