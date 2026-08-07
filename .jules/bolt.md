## 2024-05-23 - tldraw Collection Iteration Performance
**Learning:** Spreading `tldraw` Sets (like `editor.getCurrentPageShapeIds()`) or arrays into new arrays (e.g., `[...shapes]`) for iteration or argument passing creates unnecessary O(N) memory allocations. In hot paths like `useLiveImage`, this adds significant garbage collection overhead.
**Action:** Iterate Sets directly (`for (const x of set)`) and pass arrays directly to functions unless mutation safety is strictly required.
