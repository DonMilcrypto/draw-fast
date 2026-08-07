## 2024-05-22 - Tldraw Performance Patterns
**Learning:** `editor.getCurrentPageShapeIds()` returns a Set/Iterable. Spreading it (`[...ids]`) inside hot loops (like collision detection) creates unnecessary O(N) allocations. Iterating directly (`for (const id of ids)`) is significantly more efficient. Similarly, passing arrays by reference to `getHashForObject` avoids shallow copies.
**Action:** Always check return types of tldraw editor methods. Prefer direct iteration over spread syntax for large collections in `useLiveImage` or other render loops.
