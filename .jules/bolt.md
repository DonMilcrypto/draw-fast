## 2024-05-23 - Optimizing tldraw shape iteration
**Learning:** `tldraw`'s `getCurrentPageShapeIds()` returns a Set. Spreading it into an array `[...set]` inside a hot loop (like collision detection) creates unnecessary garbage. Iterating the Set directly is faster and safer.
**Action:** Check for unnecessary spread syntax on Sets in hot paths.
