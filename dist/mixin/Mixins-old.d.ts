export declare const reflectMixins: (element: any, mixins: any) => any;
export declare const getElementRelated: (element: any) => {
    storeSet: Map<any, any>;
    mixinSet: any;
    behaviorSet: any;
};
export declare const bindMixins: (element: any, mixin: any, mixSet?: any) => any;
declare const boundMixinSet: any;
export { boundMixinSet };
declare const mixinElements: any;
export { mixinElements };
declare const mixinRegistry: any;
export { mixinRegistry };
declare const mixinNamespace: any;
export { mixinNamespace };
export declare const updateMixinAttributes: (element: any, mixin: any) => void;
export declare const roots: Set<any>;
export declare const addRoot: (root?: any) => any;
export declare const updateAllMixins: (element: any) => void;
export declare const updateMixinAttributesAll: (elements: any, mixin: any) => void;
export declare const updateMixinAttributesAllInRoots: (mixin: any) => void;
export declare const nameRegistryF: FinalizationRegistry<any>;
export declare const registerMixin: (name: any, mixin: any) => void;
export declare class DOMMixin {
    constructor(name?: string | null);
    connect(wElement: any, wSelf: any, related: any): this;
    disconnect(wElement: any, wSelf: any, related: any): this;
    storeForElement(element: any): any;
    relatedForElement(element: any): {
        storeSet: Map<any, any>;
        mixinSet: any;
        behaviorSet: any;
    };
    get elements(): any;
    get storage(): any;
    get name(): any;
}
//# sourceMappingURL=Mixins-old.d.ts.map