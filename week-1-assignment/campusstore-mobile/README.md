# CampusStore 📚

A mobile campus-essentials **browsing** app built with Expo + React Native + TypeScript + Expo Router.
Students can explore stationery, snacks, study gear, bottles and room essentials available at the
campus store counter. This is a browsing interface only — there is no checkout, cart or login.

## Run it

For the live catalogue, copy `.env.example` to `.env` and set your Supabase project URL and publishable key before starting Expo. The app shows a setup message if these are missing.

```bash
npm install
npx expo start        # scan the QR code with Expo Go, or press i / a / w
npx tsc --noEmit      # typecheck
npx expo lint         # lint
```

## Screenshots (final — Assignment 5)

| Home + search preview | Product catalog (FlatList, 2 columns) | Valid but empty category | Invalid category id |
| --- | --- | --- | --- |
| <img src="docs/screenshots/a5-home-final.png" width="200" /> | <img src="docs/screenshots/a5-flatlist-study-gear.png" width="200" /> | <img src="docs/screenshots/a5-empty-category.png" width="200" /> | <img src="docs/screenshots/a5-category-not-found.png" width="200" /> |

> Screenshots were captured from the running app (Expo web build) at iPhone 14 size (390 × 844 @3x).
> `Alert` pop-ups only appear on iOS/Android — React Native Web does not implement `Alert`.

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── native tab navigator (src/app/(tabs)/_layout.tsx)
│   ├── Home      /          search preview + category grid
│   └── Explore   /explore   store hours & pick-up info
└── category/[id]            pushed on top of the tabs, has a back button
        Home → tap a CategoryCard → router.push({ pathname: '/category/[id]', params: { id } })
        ├── valid id, has products  → 2-column FlatList of ProductCards (ADD → Alert)
        ├── valid id, no products   → ListEmptyComponent ("This shelf is empty right now")
        └── unknown id (/category/999) → separate "Category not found" view
        Back (header arrow / button) → Home
```

## Folder tree

```text
src/
  app/
    _layout.tsx            # root Stack
    (tabs)/
      _layout.tsx          # tab navigator (Home / Explore)
      index.tsx            # Home: header, controlled search, category grid
      explore.tsx          # Explore: store info
    category/
      [id].tsx             # ONE dynamic screen for every category
  components/
    app-tabs.tsx           # NativeTabs (iOS / Android)
    app-tabs.web.tsx       # simple bottom tab bar for the web preview
    CategoryCard.tsx       # reusable card: category + onPress
    ProductCard.tsx        # reusable card: product + onAdd
  constants/
    colors.ts              # CampusStore palette
  types/
    category.ts            # normalized database Category model
    product.ts             # normalized database Product model
utils/
  supabase.ts              # configured client + missing-config message (project root)
database/
  schema.sql               # A6 tables, constraints, RLS
  constraint-tests.sql     # A6 controlled tests (rolled back, leaves no rows)
  seed.sql                 # A7 campus catalogue (re-runnable, no duplicates)
  queries.sql              # A7 query exercises
  permissions.sql          # A8 grants + SELECT policies + verification
  postman/                 # A8 Postman collection (no keys)
  evidence/                # A7 query results, A8 redacted API evidence
docs/screenshots/          # A1–A5 and A9–A10 screenshots
.env.example               # blank EXPO_PUBLIC_SUPABASE_URL / _KEY
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;     // e.g. 'stationery' — used in the route /category/[id]
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // points at Category.id (the relationship)
  name: string;
  price: number;      // numeric; '₹' is added in ProductCard
  quantity: string;   // pack size, e.g. 'Pack of 3', '750 ml'
  image: string;
};
```

Callback props are typed too: `onPress: (category: Category) => void` and
`onAdd: (product: Product) => void`.

## Catalog

| Category (`id`) | Products |
| --- | --- |
| Stationery (`stationery`) | 4 |
| Snacks & Munchies (`snacks`) | 4 |
| Study Gear (`study-gear`) | 4 |
| Bottles & Mugs (`bottles`) | 3 |
| Room Essentials (`room`) | 3 |
| Used Books & Notes (`books`) | 0 — real category, out of stock (shows the empty state) |

## Test scenarios

| # | Scenario | Steps | Expected | Result |
| --- | --- | --- | --- | --- |
| 1 | App launch | Open the app | Home shows header, search, *Shop by Category* grid; tabs visible | ✅ |
| 2 | Controlled search | Type `  water bottle ` | *Searching for: water bottle* (trimmed); **Clear** visible | ✅ |
| 3 | Whitespace only | Type spaces only | **Clear** visible, no preview | ✅ |
| 4 | Clear | Tap **Clear** | Input empty, preview and Clear hidden | ✅ |
| 5 | Category routing | Tap each of the 6 cards | `/category/<id>` opens with the right title and only that category's products | ✅ |
| 6 | Filtering | Open Bottles & Mugs | Exactly 3 products, none from other categories | ✅ |
| 7 | Two-column grid | Open any stocked category | 2 cards per row, header shows title + item count | ✅ |
| 8 | ADD placeholder | Tap ADD on *Wireless Mouse* | Alert: "Wireless Mouse can't be added yet — the cart is coming soon!" (no cart state) | ✅ (native) |
| 9 | Valid empty category | Open *Used Books & Notes* | "This shelf is empty right now" (ListEmptyComponent) | ✅ |
| 10 | Invalid id | Open `/category/999` | Different "Category not found" view, no crash | ✅ |
| 11 | Back | Header back arrow / *Back to Home* | Returns to Home | ✅ |
| 12 | Tabs | Tap Explore, then Home | Tabs switch; category screen opens over the tabs | ✅ |
| 13 | Small phone | 320 × 568 viewport | Text wraps, content scrolls, nothing cut off | ✅ |
| 14 | Image failure | No network | Cards show a text fallback instead of a broken image | ✅ |

`npx tsc --noEmit` and `npx expo lint` pass with no errors.

## Milestone log

### Assignment 1 — Static home shell (`assignment-1`)
- Home screen wrapped in `SafeAreaView` (top edge) with a cream "notebook paper" background.
- Navy header with app name **CampusStore**, tagline *"Ready for your next class"*, an **Open** badge
  (row built with `flexDirection: 'row'` + `justifyContent: 'space-between'`) and a pick-up location row.
- Uncontrolled search `TextInput` with an informative placeholder.
- `ScrollView` with a **Shop by Category** title, intro text and two info notes.
- All styles in `StyleSheet.create`; every string is inside `<Text>`.
- Explore tab with store hours and pick-up counter info.

| Home (iPhone 14) | Small phone (320 × 568) |
| --- | --- |
| <img src="docs/screenshots/a1-home.png" width="250" /> | <img src="docs/screenshots/a1-small-phone.png" width="250" /> |

### Assignment 2 — Controlled search + reusable category grid (`assignment-2`)
- `searchQuery` state with `useState`; the `TextInput` is controlled through `value` + `onChangeText`.
- A **Clear** `Pressable` appears only when the input is non-empty.
- When `searchQuery.trim()` is non-empty a *"Searching for: …"* preview is shown (no filtering yet).
- `src/data/categories.ts` exports the `Category` type and a typed `Category[]` with 5 campus categories.
- `src/components/CategoryCard.tsx` takes `category: Category` and `onPress: (category: Category) => void`,
  renders the image + name inside an accessible `Pressable`, and falls back to the category's first
  letter if the image cannot load.
- Home renders `categories.map(...)` with `key={category.id}` into a 2-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name.

| Search preview + Clear | Data-driven category grid |
| --- | --- |
| <img src="docs/screenshots/a2-search-preview.png" width="250" /> | <img src="docs/screenshots/a2-category-grid.png" width="250" /> |

### Assignment 3 — Stack + Tabs + dynamic category screen (`assignment-3`)
- `src/app/_layout.tsx` is the root **Stack**; `(tabs)/_layout.tsx` keeps the native tab navigator
  (Home / Explore). The category screen is registered on the root Stack so it opens *over* the tabs.
- One dynamic route: `src/app/category/[id].tsx` (no per-category screen files).
- Home uses `useRouter()` and calls
  `router.push({ pathname: '/category/[id]', params: { id: category.id } })` inside the card's press callback.
- The category screen reads `id` with typed `useLocalSearchParams<{ id: string }>()` and looks it up with
  `categories.find((item) => item.id === id)`.
- Header title: `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`.
- Unknown ids (e.g. `/category/999`) show **Category not found** with a *Back to Home* button
  (uses `router.back()`, or `router.replace('/')` if the screen was opened directly from a link).

| Category detail (`/category/bottles`) | Invalid id (`/category/999`) |
| --- | --- |
| <img src="docs/screenshots/a3-category-detail.png" width="250" /> | <img src="docs/screenshots/a3-category-not-found.png" width="250" /> |

### Assignment 4 — Typed products + filtering + reusable ProductCard (`assignment-4`)
- `src/data/products.ts` exports the `Product` type
  (`id, categoryId, name, price: number, quantity, image`) and 18 campus products — 3–4 in each of the
  5 categories. Every `categoryId` matches a real `Category.id`.
- `src/components/ProductCard.tsx` takes `product: Product` and `onAdd: (product: Product) => void`;
  it shows the image, the name (max 2 lines), pack size, `₹` price and an **ADD** `Pressable`.
- The category screen uses `products.filter((product) => product.categoryId === id)` and renders the
  result with `ScrollView` + `map` (`key={product.id}`) in a 2-column grid, with an item count.
- **ADD** shows a product-specific `Alert` ("… can't be added yet — the cart is coming soon!").
  No cart state, counters or storage.
- Unknown category handling from A3 is unchanged.

| Stationery products | Snacks products |
| --- | --- |
| <img src="docs/screenshots/a4-stationery-products.png" width="250" /> | <img src="docs/screenshots/a4-snacks-products.png" width="250" /> |

### Assignment 5 — FlatList catalog + empty/invalid states + polish (`assignment-5`)
- The category screen's `ScrollView` + `map` was replaced by a `FlatList`:
  `data={categoryProducts}`, `renderItem={({ item }) => <ProductCard … />}`,
  `keyExtractor={(item) => item.id}`, `numColumns={2}`, `columnWrapperStyle` for even spacing.
- `ListHeaderComponent` shows the category eyebrow, title and item count.
- New category **Used Books & Notes** (`books`) has no products, so its `ListEmptyComponent`
  ("This shelf is empty right now") can be verified without temporary code changes.
- Unknown ids return early with a **different** "Category not found" view (red `?` badge + Back to Home).
- ADD still only shows the product-specific Alert. A1–A4 behaviour re-tested (see *Test scenarios*).

| FlatList (Study Gear) | Empty category | Not found |
| --- | --- | --- |
| <img src="docs/screenshots/a5-flatlist-study-gear.png" width="220" /> | <img src="docs/screenshots/a5-empty-category.png" width="220" /> | <img src="docs/screenshots/a5-category-not-found.png" width="220" /> |

## Week 3 — Supabase live catalogue (Assignments 6–10)

The current app reads categories and products from a Supabase PostgreSQL project. It retains the
CampusStore screens, category navigation, product cards and product-specific ADD alert. There is no
cart, authentication or write path in the app.

### Supabase setup

1. Create your own Supabase development project and open its SQL Editor.
2. Run `database/schema.sql`, then `database/seed.sql`, then `database/permissions.sql` once each.
   The schema creates `category` and `products`; each product's `category_id` references the
   generated `category.id`, so one category can own many products. Price is numeric and nonnegative.
3. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_SUPABASE_URL` and
   `EXPO_PUBLIC_SUPABASE_KEY` using the project URL and **publishable** key from your project.
   The publishable key is intended for client apps; never use a database password or secret/service
   role key here. Restart Expo after changing environment variables.
4. Run `database/queries.sql` individually to review the query exercises. It includes a targeted
   image update; inspect its WHERE clause and row before running it.
5. Import `database/postman/CampusStore.postman_collection.json` and set its local variables. Use
   the publishable key only. Verify the GET requests and that the PATCH request is denied. Keep the
   key out of exported collections and screenshots.

The app displays separate loading, configuration/request error, empty catalogue, valid empty shelf,
and unknown category states. IDs returned by PostgreSQL are converted to strings for Expo Router;
price is converted to a JavaScript number. Category details and filtered products load together when
the route changes. A layout-only spacer keeps the last row aligned when the product count is odd.

### Week 3 screenshots (live Supabase data, 390 × 844 phone viewport)

| A9 Home — live categories | A9 search preview | A10 Stationery (odd count) | A10 Study Gear |
| --- | --- | --- | --- |
| <img src="docs/screenshots/a9-home-live-categories.png" width="190" /> | <img src="docs/screenshots/a9-search-preview.png" width="190" /> | <img src="docs/screenshots/a10-stationery-odd-grid.png" width="190" /> | <img src="docs/screenshots/a10-study-gear-live.png" width="190" /> |

| A10 valid empty category (id 6) | A10 unknown category (id 999) |
| --- | --- |
| <img src="docs/screenshots/a10-empty-category.png" width="190" /> | <img src="docs/screenshots/a10-category-not-found.png" width="190" /> |

The Stationery screen has 3 products. The layout-only spacer keeps the third card at half width, and
the header count (3) does not include the spacer. The empty-shelf and not-found screens look different
from each other.

### Demo video

[`docs/demo/campusstore-demo.mp4`](docs/demo/campusstore-demo.mp4) (39 s, recorded with Playwright
in Chromium at a 390 × 844 phone viewport, against live Supabase data). It shows:

1. Home with live categories
2. The search preview, then Clear
3. Stationery's 4 products
4. Study Gear, from its loading state to the grid
5. The empty Used Books & Notes shelf
6. The Explore tab
7. `/category/999` showing "Category not found"
8. Back to Home

On web, React Native's `Alert.alert` doesn't open anything, so the ADD alert is demonstrated on a device.

### Week 3 evidence files

| Milestone | Evidence |
| --- | --- |
| A6 | `database/schema.sql`. Run `database/constraint-tests.sql` in the SQL Editor; it prints PASS/FAIL for generated ID, negative price, invalid `category_id`, NULL fields, duplicate name and blocked delete, then rolls everything back. |
| A7 | `database/seed.sql`, `database/queries.sql`, `database/evidence/a7-query-results.md` (results recorded from the live data) |
| A8 | `database/permissions.sql`, `database/evidence/a8-api-evidence.md` (12 redacted requests/responses using the guest key: reads return 200, PATCH/INSERT/DELETE return 401 with code 42501, price unchanged) |
| A9/A10 | Screenshots above, plus the live-update checks in the table below |

### Week 3 checks and evidence

| Check | Expected result |
| --- | --- |
| `npx tsc --noEmit` | TypeScript passes |
| `npx expo lint` | Lint passes |
| Home after configuring Supabase | Categories reflect current database rows |
| Category route | Product list matches that category's `category_id` |
| Empty and unknown routes | Distinct empty-shelf and not-found views |
| Postman guest PATCH | Denied by table privileges; stored price stays unchanged |

The development project is provisioned and configured in the ignored local `.env`; credentials are
not committed. Live API checks returned 6 categories and 15 products (3 products in each of 5 stocked
categories, plus the empty Used Books & Notes category). A guest-key no-op PATCH was denied with
PostgreSQL permission code `42501`, and a follow-up read confirmed the price was unchanged. An unknown
numeric category ID returned no category and no products. TypeScript, Expo lint, and the ignored-env
check pass. These checks used the Supabase JavaScript client; the Postman collection is included for
independent classroom evidence. Week 3 screenshots were captured from the Expo web build at a phone viewport. A device demo is
recorded separately for submission. External Unsplash images need network access; when one fails to
load, the card shows a "No image" fallback instead of breaking the layout.

### Dashboard-only checks (record results here)

These steps need the Supabase dashboard (owner access), which the publishable key cannot do by design:

- [x] **A6:** ran `database/constraint-tests.sql` on 2026-12-10. All 7 tests passed, nothing was left
  behind (still 6 categories / 15 products) and RLS is on for both tables.

  <img src="docs/screenshots/a6-constraint-tests.png" width="600" />
- [x] **A7 manual insertion:** "Sticky Note Cubes" (400 sheets, ₹85, Stationery) was added by hand in
  Table Editor and received generated id 29. It appears in the app after reopening Stationery. The
  catalogue is now 16 products: Stationery has 4, and the other four stocked categories still have 3
  each (odd counts), with Used Books & Notes empty.

| Table Editor row (id 29) | Same row live in the app |
| --- | --- |
| <img src="docs/screenshots/a7-table-editor-manual-row.png" width="420" /> | <img src="docs/screenshots/a7-manual-row-in-app.png" width="190" /> |
- [x] **A7 targeted update:** product 1's image was changed from `w=800` to `w=900`. Exactly one row
  changed; see `database/evidence/a7-query-results.md`.
- [x] **A9 live category edit:** category 4 was renamed in the database, and Home showed the new name
  after reopening, with no source edit. The name was restored afterwards.
- [x] **A10 live product edit:** Smooth Gel Pens was changed from ₹60 to ₹65, and the Stationery screen
  showed ₹65 after reopening. The price was restored afterwards.
- [x] **A10 new product:** "USB-C Hub" was inserted into Study Gear, and the screen showed it with the
  count at 4 items. The row was deleted afterwards, so the catalogue is back to 15 products.

| A9 category renamed in DB | A10 price changed in DB | A10 product inserted in DB |
| --- | --- | --- |
| <img src="docs/screenshots/a9-live-category-rename.png" width="190" /> | <img src="docs/screenshots/a10-live-price-update.png" width="190" /> | <img src="docs/screenshots/a10-live-new-product.png" width="190" /> |

Database writes for these tests used the project owner's secret key from an ignored local file
(`.env.admin`). That key is never used by the app and is not committed.
