export declare const initTextStyle: (element: any, ctx: any) => void;
export declare const measureText: (text: any, element: any) => TextMetrics | {
    width: null;
};
export declare const measureInputInFocus: (input: HTMLInputElement) => TextMetrics | {
    width: null;
};
export declare const computeCaretPosition: (input: HTMLInputElement, point: [number, number]) => number;
export declare const computeCaretPositionFromClient: (input: HTMLInputElement, client: [number, number]) => number;
//# sourceMappingURL=Measure.d.ts.map