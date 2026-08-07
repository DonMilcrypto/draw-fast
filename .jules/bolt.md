## 2026-01-31 - Iterating tldraw Sets
**Learning:** Iterating `tldraw` Sets (like `editor.getCurrentPageShapeIds()`) by spreading them into arrays (`[...set]`) causes unnecessary memory allocation in hot loops.
**Action:** Use `for (const id of set)` to iterate directly.
