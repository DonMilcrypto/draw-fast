## 2024-05-22 - Tldraw "next" version limitations
**Learning:** The project uses `tldraw: "next"`, which lacks stable efficient spatial query methods like `getShapesInRect`.
**Action:** Manual collision detection loops (like in `getShapesTouching`) are necessary but should be optimized for memory (avoid spreading sets).
