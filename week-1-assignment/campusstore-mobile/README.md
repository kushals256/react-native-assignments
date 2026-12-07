# CampusStore 📚

A mobile campus-essentials **browsing** app built with Expo + React Native + TypeScript + Expo Router.
Students can explore stationery, snacks, study gear, bottles and room essentials available at the
campus store counter. This is a browsing interface only — there is no checkout, cart or login.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go, or press i / a / w
npx tsc --noEmit      # typecheck
npx expo lint         # lint
```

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
