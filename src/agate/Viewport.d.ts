import type { StyleTuple } from "@fest-lib/style-lib";
/** Stamp overlay IME + `viewport-fit=cover` ([MDN viewport](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport)). */
export declare const ensureViewportInteractiveWidgetOverlay: () => void;
export declare const ensureVirtualKeyboardOverlay: () => void;
export type FixedOverlayViewport = {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
};
/** Build client-coordinate bounds for a fixed overlay root. */
export declare const createFixedOverlayViewport: (width: number, height: number, left?: number, top?: number) => FixedOverlayViewport;
/**
 * Read bounds for `position: fixed` overlays.
 * INVARIANT: use the same client-coordinate origin as PointerEvent and DOMRect;
 * layout-lock variables remain reserved for desktop/workspace sizing.
 */
export declare const readFixedOverlayViewport: () => FixedOverlayViewport;
/** Restore the native `scrollIntoView` (uninstall the IME patch). */
export declare const restoreImeScrollIntoView: () => void;
/**
 * Whether the IME `scrollIntoView` patch is currently installed.
 *
 * WHY: a leaked patch changes `Element.prototype.scrollIntoView` for every
 * framework on the page — the diagnostics module reports it and
 * {@link restoreImeScrollIntoView} removes it.
 */
export declare const isImeScrollIntoViewPatched: () => boolean;
/** IME overlay height in CSS px. Capacitor: Keyboard plugin only (no `env(keyboard-inset-*)`). */
export declare const readVirtualKeyboardHeightPx: () => number;
export declare const getAvailSize: () => {
    "--screen-width": string;
    "--screen-height": string;
    "--avail-width": string;
    "--avail-height": string;
    "--view-height": string;
    "--pixel-ratio": string;
};
export declare const availSize: {
    "--screen-width": string;
    "--screen-height": string;
    "--avail-width": string;
    "--avail-height": string;
    "--view-height": string;
    "--pixel-ratio": string;
};
export declare const classes: StyleTuple[];
export declare const orientationNumberMap: {
    "portrait-primary": number;
    "landscape-primary": number;
    "portrait-secondary": number;
    "landscape-secondary": number;
};
export declare const updateVP: (ev?: any) => void;
export declare const getCorrectOrientation: () => string;
/** Start IME / visualViewport listeners once (Process Capacitor has no SpeedDial). */
export declare const ensureViewportTracking: () => void;
export declare const whenAnyScreenChanges: (cb: () => void) => () => void;
export declare const fixOrientToScreen: (element: HTMLElement & {
    orient?: number;
}) => (() => void) | undefined;
//# sourceMappingURL=Viewport.d.ts.map