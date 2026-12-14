export declare class EventBus {
    #private;
    constructor();
    off(name: any, cb: any): this;
    on(name: any, cb: any): this;
    fire(name: any, args?: {}): any[];
}
export declare const initEventBus: () => EventBus;
export default initEventBus;
//# sourceMappingURL=EventBus.d.ts.map