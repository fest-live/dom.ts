/**
 * Launcher / speed-dial style grids: hit-testing in oriented space.
 * Pair with Veela `.ui-launcher-grid` + `compute_grid_item_cell` on items, and `fest/lure` `bindDraggable` / app `bindInteraction`.
 * Grid hosts should set `--layout-c` / `--layout-r` (and `data-grid-columns` / `data-grid-rows`); CSS bridges `--sd-inherit-*` onto children so cell clamps match the **closest** grid’s logical + orient-swapped (`--cs-layout-*`) tracks.
 */
import type { GridArgsType, GridLayoutLike } from "@fest-lib/core";
/** Read `data-grid-columns` / `data-grid-rows` with optional JS override. */
export declare const readLauncherLayoutFromElement: (el: HTMLElement, layoutOverride?: GridLayoutLike) => [number, number];
/**
 * Map viewport client coordinates to grid cell `[col, row]` (collision-aware via `redirectCell`).
 * `gridSystem` should live under a `ui-orientbox` (or carry `orient`) so `orientOf` is correct.
 */
export declare const resolveGridCellFromClientPoint: (gridSystem: HTMLElement | null | undefined, clientPoint: [number, number], args?: Partial<GridArgsType> & {
    layout?: GridLayoutLike;
}, mode?: "floor" | "round") => [number, number];
//# sourceMappingURL=LauncherGrid.d.ts.map