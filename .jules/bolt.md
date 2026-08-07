## 2024-05-23 - optimize-shape-iteration
**Learning:** `editor.getCurrentPageShapeIds()` returns a Set/Iterable. Spreading it into an array (`[...ids]`) inside a hot loop (like `updateDrawing` or collision detection) creates significant memory allocation and GC pressure, slowing down interactions.
**Action:** Iterate the iterable directly using `for (const id of ids)` instead of spreading it. Avoid unnecessary array copies when passing collections to functions that accept iterables or don't mutate input.
