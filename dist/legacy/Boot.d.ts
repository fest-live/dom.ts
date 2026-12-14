export declare class Boot {
    #private;
    constructor(system?: never[], preInit?: never[]);
    addSystem(module: any): this;
    addPreInit(module: any): this;
    boot(options?: {}): Promise<PromiseSettledResult<any>[][]>;
}
export declare const initBoot: () => Boot;
export default initBoot;
//# sourceMappingURL=Boot.d.ts.map