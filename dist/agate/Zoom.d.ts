export declare const getZoom: () => number;
declare const zoomValues: any;
export { zoomValues };
export declare const zoomOf: (element?: HTMLElement) => any;
export declare const changeZoom: (scale?: number) => number;
export declare const fixedClientZoom: (element?: HTMLElement) => any;
export declare const unfixedClientZoom: (element?: HTMLElement) => number;
export declare const orientOf: (element?: HTMLElement) => number;
export declare const getBoundingOrientRect: (element: any, orient?: number | null | undefined) => {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
};
export declare const bbw: (el: any, orient?: null) => any;
export declare const bbh: (el: any, orient?: null) => any;
export declare const cbw: (el: any, orient?: null) => any;
export declare const cbh: (el: any, orient?: null) => any;
//# sourceMappingURL=Zoom.d.ts.map