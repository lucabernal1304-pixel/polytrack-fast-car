console.log("[FastCarMod] File loaded!");

class FastCarMod {
    init = (pmlInstance) => {};
    postInit = () => {};
    onGameLoad = () => {};
    errorInit = () => {};

    preInit = (pmlInstance) => {
        console.log("[FastCarMod] preInit() registering WASM engine boost...");

        // Patch engine force (vanilla = 4000 -> 20000)
        pmlInstance.registerPhysicsMixin({
            type: 0,
            offset: 194624,
            value: 20000.0
        });
    };
}

export let polyMod = new FastCarMod();
