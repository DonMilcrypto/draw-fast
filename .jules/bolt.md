## 2024-05-23 - Performance & Safety in tldraw Loops
**Learning:** `tldraw` methods like `getShapePageBounds(id)` can return `undefined`, causing runtime crashes if not checked, especially in loops. Also, iterating `tldraw` Sets directly is more memory efficient than spreading them into arrays.
**Action:** Always add safety checks for `bounds` in collision loops and avoid `[...set]` spreads in hot paths.

## 2024-05-23 - Package Lock Pollution
**Learning:** `npm install` in this environment reformats `package-lock.json` (likely due to version/manager differences), causing massive diffs.
**Action:** Always revert `package-lock.json` before submitting unless dependencies were explicitly changed.
