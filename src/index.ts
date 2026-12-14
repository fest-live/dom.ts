export * from "./agate/Properties";
export * from "./agate/Detect";
export * from "./agate/Zoom";
export * from "./agate/Utils";
/* WHY: side-effect — `export *` can drop Viewport and skip overlaysContent / interactive-widget. */
import "./agate/Viewport";
export * from "./agate/Viewport";
export * from "./agate/Measure";
export * from "./agate/LauncherGrid";

/* WHY: side-effect — register the runtime diagnostics so an app (or an agent)
 * can check and repair dom.ts's global patches from a single place. */
import { installDomDiagnostics } from "./runtime/diagnostics";
installDomDiagnostics();
export * from "./runtime/diagnostics";

//
export * from "./decor/Animation";
export * from "./decor/Shape";

//
export * from "./mixin/Observer";
export * from "@fest-lib/style-lib";
export * from "./mixin/Behavior";
export * from "./mixin/Mixins";
export * from "./mixin/Store";
export * from "./mixin/Handler";

// TODO: move `fest/lure`
export * from "./mixin/junction/JunctionMixins";
