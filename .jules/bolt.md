## 2024-05-23 - Set Iteration Overhead
**Learning:** Spreading a Set into an array `[...set]` just to iterate over it adds significant overhead (~30-50% slower + O(n) memory allocation) compared to direct iteration `for (const x of set)`.
**Action:** Always iterate `tldraw` Sets (like `editor.getCurrentPageShapeIds()`) directly.
