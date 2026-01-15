## 2024-05-22 - Set Iteration Optimization
**Learning:** `tldraw` returns Sets for shape IDs. Iterating them directly is faster than spreading into arrays (`[...set]`), especially in hot paths like `getShapesTouching`.
**Action:** Always check if a collection is iterable before spreading it unnecessarily.
