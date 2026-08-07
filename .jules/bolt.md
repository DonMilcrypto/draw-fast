## 2024-05-22 - [Optimizing tldraw Set Iteration]
**Learning:** `editor.getCurrentPageShapeIds()` returns a Set. Spreading it into an array `[...ids]` inside a hot loop (like collision detection) causes unnecessary O(N) memory allocation and GC pressure.
**Action:** Iterate the Set directly (`for (const id of ids)`) and verify bounds existence (`editor.getShapePageBounds(id)`) before access.
