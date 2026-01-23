## 2024-05-23 - tldraw Set iteration and safety
**Learning:** `editor.getCurrentPageShapeIds()` returns a Set/iterable. Spreading it `[...ids]` is wasteful in hot loops like `update-drawings`. Also `editor.getShapePageBounds(id)` can return undefined, so always check for existence before using `.collides()`.
**Action:** Always iterate `tldraw` Sets directly and guard against missing bounds.
