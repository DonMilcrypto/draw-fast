# Bolt's Journal

## 2024-05-22 - tldraw Set Iteration
**Learning:** `tldraw` often returns Sets for collections like `getCurrentPageShapeIds`. Spreading these into arrays (`[...set]`) inside hot loops (like `getShapesTouching`) causes unnecessary memory allocation and garbage collection pressure.
**Action:** Iterate Sets directly using `for (const item of set)` instead of spreading.

## 2024-05-22 - tldraw Bounds Safety
**Learning:** `editor.getShapePageBounds(id)` can return `undefined` if the shape is missing or invalid. Non-null assertions (`!`) on the result can cause runtime crashes.
**Action:** Always check `if (!bounds) continue` or handle `undefined` explicitly before using the bounds object.
