export type Point = {
    x: number;
    y: number;
};
export declare const transformationMatrixCache: WeakMap<Element, DOMMatrix>;
export declare function convertPointFromPageToNode(element: Element, pageX: number, pageY: number): Point;
export declare function convertPointFromNodeToPage(element: Element, nodeX: number, nodeY: number): Point;
export declare function getNodeFullTransform(element: Element): DOMMatrix;
//# sourceMappingURL=Geometry.d.ts.map