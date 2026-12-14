export declare class StateManager {
    elements: WeakMap<HTMLElement, any>;
    named: Map<string, any>;
    constructor();
    set(name: string, state: any, whatToDo?: Function | null): this;
    bind(element: HTMLElement, state: any, whatToDo?: Function | null): this;
    get(element: HTMLElement | string): any;
}
export default class State {
    static $story: any[];
    constructor();
    static pushState(obj: any, href: any): void;
    static replaceState(obj: any, href: any): void;
    static back(): void;
}
export declare const initHistory: () => void;
//# sourceMappingURL=Deprecated.d.ts.map