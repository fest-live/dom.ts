export declare const observeContentBox: (element: any, cb: any) => {
    disconnect: () => any;
};
export declare const observeBorderBox: (element: any, cb: any) => {
    disconnect: () => any;
};
export declare const observeAttribute: (element: any, attribute: any, cb: any) => MutationObserver;
export declare const observeAttributeBySelector: (element: any, selector: any, attribute: any, cb: any) => MutationObserver;
export declare const observeBySelector: (element: any, selector?: string, cb?: (mut: any, obs: any) => void) => MutationObserver | {
    disconnect: () => void;
};
//# sourceMappingURL=Observer.d.ts.map