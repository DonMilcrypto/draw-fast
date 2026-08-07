# Bolt's Journal - Critical Learnings

## 2024-05-22 - [Project Setup]
**Learning:** The project uses `next` version of `tldraw` which might lack some optimization methods like `getShapesInRect`. Manual collision detection is necessary but needs to be optimized (avoid spreads, handle undefined bounds).
**Action:** Always check `tldraw` version and availability of methods before assuming they exist. Optimize loops to avoid allocation.
