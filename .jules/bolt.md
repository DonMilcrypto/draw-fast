# Bolt's Performance Journal

This journal records critical performance learnings, architectural bottlenecks, and optimization results.

## 2024-05-22 - [tldraw Set Iteration]
**Learning:** Iterating `tldraw` Sets (like `editor.getCurrentPageShapeIds()`) by spreading them into arrays `[...set]` causes unnecessary memory allocation in hot loops.
**Action:** Iterate the Set directly using `for (const x of set)` to avoid shallow copying.

## 2024-05-22 - [Array Spread in tldraw Utils]
**Learning:** Passing `[...array]` to `getHashForObject` or `getSvgString` creates unnecessary shallow copies.
**Action:** Pass the array directly if it's already an array.
