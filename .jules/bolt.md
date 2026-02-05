## 2026-02-05 - Optimizing Set Iteration and Array Spreads
**Learning:** Spreading a `Set` (or large array) into a new array just to iterate over it (e.g., `[...set]`) is a significant performance anti-pattern in hot paths, causing unnecessary O(N) memory allocation and garbage collection pressure.
**Action:** Always iterate `Set`s directly using `for (const item of set)`. Avoid `[...arr]` in function calls if the receiving function accepts the iterable or if the array is already available.
