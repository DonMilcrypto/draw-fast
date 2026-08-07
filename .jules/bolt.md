## 2024-05-22 - [Optimizing tldraw loop iterations]
**Learning:** `tldraw` sets should be iterated directly. Spreading `[...set]` creates unnecessary array allocations which can be costly in hot paths like `updateDrawing` loop. Also, `editor.getShapePageBounds(id)` can return undefined, so safety checks are crucial to avoid runtime crashes.
**Action:** When iterating over tldraw shapes or sets, avoid spread syntax if possible. Always null-check bounds before using them.
