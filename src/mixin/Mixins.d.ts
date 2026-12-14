/**
 * Mixins-2.ts — TypeScript bridge: dom.ts mixins <-> Custom Attributes.
 * Save/rename this attachment from Mixins-2.ts.txt to src/mixin/Mixins.ts,
 * or update all imports to src/mixin/Mixins-2.ts. Do not run the old Mixins.ts
 * observers concurrently with this replacement: the old implementation does
 * not know about source leases and can duplicate lifecycle calls.
 *
 * Sources used: the Mixins.ts, custom-attributes.js and declarations supplied
 * with the request; the Custom Attributes proposal/polyfill linked there.
 * The Observer/Store/Behavior/style imports below are the APIs visible in the
 * supplied Mixins.ts; their latest repository implementations were not fetched.
 *
 * Requirements: TypeScript 5.x, target ES2021+, lib DOM + DOM.Iterable + ES2021.
 * This module contains executable TypeScript, not JavaScript with declarations.
 * Public types have distinct names to avoid clashes with the supplied .d.ts.
 * Use getCustomAttributes()/getCustomAttributeBase() for typed access, or keep
 * the supplied Custom Attributes global declarations in your project.
 *
 * Compatibility boundaries (this is not a claim of standards conformance):
 * - MutationObserver lifecycle delivery is asynchronous; call flushMixins()
 *   for explicit reconciliation, or await settleMixins() in tests.
 * - The fallback patches only the current realm, only upgrades null-namespace
 *   attributes on HTML elements, and cannot find pre-existing closed shadows.
 * - Scoped registries, explicit null registries, Attr subclasses, upgrade(),
 *   initialize(), attribute-node replacement, adoption, and moveBefore() where
 *   already implemented by the browser are supported. moveBefore itself is
 *   NOT polyfilled. Historical transient connect/disconnect states inside one
 *   MutationObserver batch cannot be reconstructed in every case.
 * - No Promise.withResolvers dependency. Existing Custom Attributes support
 *   is reused, never deliberately overwritten. A partial API is rejected.
 * - Registrations are strong by design. FinalizationRegistry cannot delete
 *   an object strongly retained in a name Map; unregisterMixin is explicit.
 * - Native/external registry timing and scope rules remain that registry's
 *   responsibility. Install its polyfill BEFORE importing this module if used.
 * - Module-owned observers/roots have application lifetime. removeRoot()
 *   stops the mixin observer; the installed global attribute polyfill has no
 *   uninstall operation. Imports themselves must be SSR-safe for SSR usage.
 *
 * Example (after importing this module in a browser):
 *
 * const click = new DOMMixin();
 * click.connect = (ref, _self, related) => {
 *   const element = ref.deref();
 *   if (!element) return;
 *   const handler = () => console.log(related.attribute?.value);
 *   element.addEventListener('click', handler);
 *   return () => element.removeEventListener('click', handler);
 * };
 * registerCrossMixin('click', click, { attributeName: 'x-click' });
 * // <button data-mixin="click" x-click="hello"> has ONE click connection.
 * // Removing either source alone does not disconnect the remaining source.
 *
 * const merged = mergeMixins('combined', click, otherMixin);
 * mixinToCustomAttribute('x-combined', merged);
 *
 * const Base = getCustomAttributeBase();
 * class TitleAttribute extends Base {
 *   connectedCallback() {
 *     this.ownerElement?.setAttribute('title', this.value);
 *   }
 *   attributeChangedCallback(_old: string | null, value: string | null) {
 *     if (value !== null) this.ownerElement?.setAttribute('title', value);
 *   }
 * }
 * customAttributeToMixin('title', TitleAttribute, {
 *   attributeName: 'x-title', value: 'From data-mixin'
 * });
 * // <div data-mixin="title"> materializes a real x-title Attr instance.
 *
 * Verification recipe (not executed when this file was generated):
 * 1. Register a mixin counting connect/disconnect, attach an element with both
 *    sources, await settleMixins(): connect === 1.
 * 2. Remove data-mixin only, await: disconnect === 0.
 * 3. Remove x-click too, await: disconnect === 1.
 * 4. Reinsert a removed subtree: one new connection, no leaked event listener.
 * 5. Replace its Attr node; test rapid a->b->c values and scoped shadow roots.
 */
import { getStoresOfElement } from './Store';
export type Cleanup = () => void;
export type Root = Document | DocumentFragment | Element;
export type MixinSource = object | symbol;
export interface Related {
    storeSet: ReturnType<typeof getStoresOfElement>;
    mixinSet: WeakSet<Mixin> | undefined;
    behaviorSet: unknown;
    attribute?: Attr;
    attributes: ReadonlySet<Attr>;
    value?: string;
    signal?: AbortSignal;
}
export interface Mixin {
    readonly name?: string;
    connect?(element: WeakRef<Element>, self: Mixin, related: Related): unknown;
    disconnect?(element: WeakRef<Element>, self: Mixin, related: Related): unknown;
    attributeChangedCallback?(element: WeakRef<Element>, self: Mixin, related: Related, oldValue: string | null, newValue: string | null): unknown;
    adoptedCallback?(element: WeakRef<Element>, self: Mixin, related: Related, oldDocument: Document, newDocument: Document): unknown;
    connectedMoveCallback?(element: WeakRef<Element>, self: Mixin, related: Related): unknown;
}
export interface DomCustomAttribute extends Attr {
    connectedCallback?(): void;
    disconnectedCallback?(): void;
    connectedMoveCallback?(): void;
    adoptedCallback?(oldDocument: Document, newDocument: Document): void;
    attributeChangedCallback?(oldValue: string | null, newValue: string | null): void;
}
export interface DomCustomAttributeConstructor {
    new (): DomCustomAttribute;
    readonly prototype: DomCustomAttribute;
}
export interface DomCustomAttributeRegistry {
    define(name: string, constructor: DomCustomAttributeConstructor): void;
    get(name: string): DomCustomAttributeConstructor | undefined;
    getName(constructor: DomCustomAttributeConstructor): string | null;
    whenDefined(name: string): Promise<DomCustomAttributeConstructor>;
    upgrade(root: Node): void;
    initialize(root: Node): void;
}
export interface DomCustomAttributeRegistryConstructor {
    new (): DomCustomAttributeRegistry;
    readonly prototype: DomCustomAttributeRegistry;
}
export interface AttributeOptions {
    customAttributeRegistry?: DomCustomAttributeRegistry | null;
}
export interface BridgeOptions {
    registry?: DomCustomAttributeRegistry;
    attributeName?: string;
}
export declare function isValidCustomAttributeName(name: string): boolean;
export declare const boundMixinSet: WeakMap<Element, WeakSet<Mixin>>;
export declare const mixinElements: WeakMap<Mixin, WeakSet<Element>>;
export declare const mixinRegistry: Map<string, Mixin>;
export declare const mixinNamespace: WeakMap<Mixin, string>;
export declare const roots: Set<Root>;
export declare function getElementRelated(element: Element, mixin?: Mixin, attribute?: Attr): Related;
export declare function updateAllMixins(element: Element): Element;
export declare function updateMixinAttributes(element: Element, mixin: Mixin | string): Element;
export declare function updateMixinAttributesAll(elements: Iterable<Element>, mixin?: Mixin | string): void;
export declare function updateMixinAttributesAllInRoots(mixin?: Mixin | string): void;
export declare function bindMixins(element: Element, mixin: Mixin, mixSet?: WeakSet<Mixin>): Element;
export declare function unbindMixins(element: Element, mixin: Mixin, reflect?: boolean): Element;
export declare function reflectMixins(element: Element | null | undefined, mixins?: Iterable<Mixin> | Map<unknown, Mixin>): Element | null | undefined;
export declare function registerMixin(name: string, mixin: Mixin): Mixin;
export declare function unregisterMixin(name: string): boolean;
export declare const nameRegistryF: FinalizationRegistry<string> | undefined;
export declare function addRoot(root?: Root | null): Root | undefined;
export declare function removeRoot(root: Root): boolean;
export declare class DOMMixin implements Mixin {
    constructor(name?: string | null);
    connect(_element: WeakRef<Element>, _self: Mixin, _related: Related): unknown;
    disconnect(_element: WeakRef<Element>, _self: Mixin, _related: Related): unknown;
    storeForElement(element: Element): unknown;
    relatedForElement(element: Element): Related;
    get elements(): WeakSet<Element> | undefined;
    get storage(): unknown;
    get name(): string | undefined;
}
export declare function isSupported(): boolean;
export declare function isPolyfilled(): boolean;
export declare function apply(): DomCustomAttributeRegistry;
export declare function getCustomAttributes(): DomCustomAttributeRegistry;
export declare function createCustomAttributeRegistry(): DomCustomAttributeRegistry;
export declare function getCustomAttributeBase(): DomCustomAttributeConstructor;
export declare function createCustomAttribute(name: string, options?: {
    document?: Document;
    registry?: DomCustomAttributeRegistry | null;
}): DomCustomAttribute;
export declare function mixinToCustomAttribute(attributeName: string, mixin: Mixin, options?: Pick<BridgeOptions, 'registry'>): DomCustomAttributeConstructor;
export declare function registerCrossMixin(name: string, mixin: Mixin, options?: BridgeOptions): {
    mixin: Mixin;
    attribute: DomCustomAttributeConstructor;
};
export interface AttributeMixinOptions extends BridgeOptions {
    value?: string | ((element: Element) => string);
}
export declare function customAttributeToMixin(name: string, constructor: DomCustomAttributeConstructor, options?: AttributeMixinOptions): Mixin;
export declare function mergeMixins(name: string | null, ...input: readonly Mixin[]): Mixin;
export declare function flushMixins(): void;
export declare function settleMixins(): Promise<void>;
//# sourceMappingURL=Mixins.d.ts.map