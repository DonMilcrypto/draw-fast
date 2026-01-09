## 2024-05-23 - [Optimization in `getShapesTouching`]
**Learning:** Iterating over `tldraw`'s `getCurrentPageShapeIds()` (which returns a Set) by spreading it into an array (`[...ids]`) is a common anti-pattern that causes unnecessary allocation. Iterating the Set directly is more efficient. Also, `getShapePageBounds(id)` can return undefined, so explicit checks are safer than `!`.
**Action:** Always check for direct iteration capabilities on collections before spreading. Ensure `getShapePageBounds` result is checked before use.
