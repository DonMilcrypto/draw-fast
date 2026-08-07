## 2024-05-22 - Tldraw Set Iteration
**Learning:** `editor.getCurrentPageShapeIds()` returns a Set/Iterable. Spreading it into an array (`[...set]`) for iteration causes unnecessary O(n) memory allocation.
**Action:** Iterate directly using `for (const id of set)` to avoid allocation in hot paths like collision detection.
