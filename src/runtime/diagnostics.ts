/*
 * Filename: diagnostics.ts
 * FullPath: modules/projects/dom.ts/src/runtime/diagnostics.ts
 * FIND:fest-diagnostics
 * TAG:dom,diagnostics,debug,repair
 * WHY: @fest-lib/dom patches shared globals (Element.prototype, custom
 *      attributes). A leaked or half-applied patch is invisible until a page
 *      misbehaves — this module makes the patch state observable and
 *      reversible at runtime.
 * INVARIANT: `check()` is read-only; only `repair()` changes state.
 */

import {
    registerDiagnostics,
    type FestDiagnostic,
    type FestIssue,
    type FestRepairResult,
} from "@fest-lib/core";
import { isPolyfilled, isSupported } from "../mixin/Mixins";
import { restoreImeScrollIntoView, isImeScrollIntoViewPatched } from "../agate/Viewport";

const hasDom = (): boolean =>
    typeof document !== "undefined" && typeof Element !== "undefined";

const diagnostic: FestDiagnostic = {
    package: "@fest-lib/dom",

    check(): FestIssue[] {
        const issues: FestIssue[] = [];

        if (!hasDom()) {
            issues.push({
                code: "dom.no-document",
                severity: "info",
                message: "No DOM available — the package is loaded in a server / worker context.",
            });
            return issues;
        }

        // 1. The IME scrollIntoView patch must only exist on a Capacitor host.
        const patched = isImeScrollIntoViewPatched();
        const capacitor = isCapacitorHost();
        if (patched && !capacitor) {
            issues.push({
                code: "dom.scroll-into-view-leaked",
                severity: "error",
                message:
                    "Element.prototype.scrollIntoView is patched on a non-Capacitor host — " +
                    "the IME patch leaked and changes behaviour for every framework on the page.",
                repairable: true,
            });
        }

        // 2. The custom-attributes polyfill must not shadow a native API.
        if (isPolyfilled() && isSupported()) {
            issues.push({
                code: "dom.custom-attributes-shadowing-native",
                severity: "error",
                message:
                    "The custom-attributes polyfill is installed while the native API is present — " +
                    "the polyfill shadows the platform implementation.",
                repairable: false,
            });
        }

        return issues;
    },

    repair(): FestRepairResult {
        const fixed: string[] = [];
        const failed: { code: string; reason: string }[] = [];

        if (isImeScrollIntoViewPatched() && !isCapacitorHost()) {
            try {
                restoreImeScrollIntoView();
                fixed.push("dom.scroll-into-view-leaked");
            } catch (error) {
                failed.push({
                    code: "dom.scroll-into-view-leaked",
                    reason: String((error as Error)?.message ?? error),
                });
            }
        }

        return { fixed, failed };
    },

    inspect(): Record<string, unknown> {
        return {
            hasDom: hasDom(),
            scrollIntoViewPatched: isImeScrollIntoViewPatched(),
            capacitorHost: isCapacitorHost(),
            customAttributesNative: isSupported(),
            customAttributesPolyfilled: isPolyfilled(),
        };
    },
};

/* ------------------------------------------------------------------------- *
 * Local probes (kept here so the diagnostic is self-contained)
 * ------------------------------------------------------------------------- */

/** Whether the host is a Capacitor WebView. */
function isCapacitorHost(): boolean {
    try {
        if (typeof document === "undefined") return false;
        if (document.documentElement?.dataset?.cwspNativeShell === "capacitor") return true;
        const capacitor = (globalThis as any).Capacitor;
        return typeof capacitor?.isNativePlatform === "function" && capacitor.isNativePlatform();
    } catch {
        return false;
    }
}

/** Register dom.ts diagnostics. Called once from the package entry. */
export const installDomDiagnostics = (): (() => void) => registerDiagnostics(diagnostic);

export { diagnostic as domDiagnostic };
