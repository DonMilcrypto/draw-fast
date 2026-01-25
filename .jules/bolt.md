## 2024-05-24 - Array Spreading in Hot Paths
**Learning:** The `tldraw` integration pattern in `useLiveImage.tsx` uses `[...set]` and `[...array]` spreads inside frequent event loops (like `update-drawings`). This causes unnecessary O(N) allocations and GC pressure.
**Action:** Iterate iterables directly using `for (const x of iterable)` and pass arrays by reference when they are not mutated.
