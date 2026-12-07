# CampusStore — submission kit & viva prep

Project: `campusstore-mobile/` (git repo, tags `assignment-1` … `assignment-5`).
Screenshots: `campusstore-mobile/docs/screenshots/` (two or more per milestone).

## Per-milestone submission

| Tag | Screenshots | README change summary |
| --- | --- | --- |
| assignment-1 | a1-home.png, a1-small-phone.png | Static home: SafeAreaView, header row (flexDirection), uncontrolled search, ScrollView "Shop by Category", StyleSheet. |
| assignment-2 | a2-search-preview.png, a2-category-grid.png | Controlled search + Clear + "Searching for" preview; Category type/data; reusable CategoryCard; map grid with flexWrap; Alert on tap. |
| assignment-3 | a3-category-detail.png, a3-category-not-found.png | Root Stack + tabs; dynamic category/[id]; router.push; typed useLocalSearchParams + find; title via `category?.name ?? 'Category'`; not-found view. |
| assignment-4 | a4-stationery-products.png, a4-snacks-products.png | Product type + 18 products; filter by categoryId; reusable ProductCard with typed onAdd; ADD → product-specific Alert. |
| assignment-5 | a5-flatlist-study-gear.png, a5-empty-category.png (+ a5-category-not-found.png) | FlatList (renderItem, keyExtractor, numColumns=2, columnWrapperStyle, header, empty); distinct invalid view; full README. |

Demo (30–60 s) idea: Home → type in search → Clear → tap Stationery → tap ADD (alert) → back →
Used Books & Notes (empty) → back → Explore tab.

## Viva answers (short)

1. **Text vs raw text in View** — native views can't render strings; only `<Text>` maps to a native text element (raw text throws an error).
2. **Controlled TextInput** — its `value` comes from `searchQuery` state and every keystroke goes through `onChangeText={setSearchQuery}`, so React state is the single source of truth.
3. **Category[] / Product[]** — TypeScript checks every object has the right fields/types (e.g. `price` is a number), catches typos and gives autocomplete.
4. **categoryId → category.id** — that's the relationship (like a foreign key) letting us filter which products belong to the opened category.
5. **Unknown id** — `find` returns `undefined`; we render a "Category not found" view instead of crashing, and the title falls back with `?? 'Category'`.
6. **router.push inside a press callback** — navigation should happen in response to the user's tap; calling it during render would navigate on every render.
7. **find vs filter** — one category matches an id (`find` → single item or undefined); many products can match (`filter` → array, maybe empty).
8. **renderItem / keyExtractor** — `renderItem` receives `{ item, index, … }` and returns the card JSX; `keyExtractor` returns a unique stable string (`item.id`) per row.
9. **FlatList vs ScrollView + map** — FlatList renders lazily (only what's on screen), so it scales to long lists and gives header/empty/columns props for free.
10. **ADD is only an Alert** — a real cart needs shared state/persistence (Context, storage, backend) which isn't covered in Class 1–2.

Code to point at: useState binding — `src/app/(tabs)/index.tsx`; typed callback — `onAdd` in
`src/components/ProductCard.tsx`; [id] route — `src/app/category/[id].tsx`; FlatList props — same file.
