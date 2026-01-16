## 2024-05-22 - Optimizing tldraw ID Iteration
**Learning:** `editor.getCurrentPageShapeIds()` returns a Set, not an array. Spreading it `[...ids]` inside hot loops (like `getShapesTouching`) creates unnecessary O(n) allocations.
**Action:** Iterate the Set directly (`for (const id of ids)`) to avoid garbage collection pressure during frequent updates.
