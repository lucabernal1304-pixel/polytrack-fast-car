console.log("[FastCarMod] File loaded!");

class FastCarMod {
    #loaded = false;

    get isLoaded() {
        return this.#loaded;
    }

    set loaded(state) {
        this.#loaded = state;
    }

    get loaded() {
        return this.#loaded;
    }

    setLoaded = (loaded) => {
        this.#loaded = loaded;
    };

    init = (pmlInstance) => {};
    postInit = () => {};
    onGameLoad = () => {};
    errorInit = () => {};

    preInit = (pmlInstance) => {
        console.log("[FastCarMod] preInit() registering WASM engine boost...");

        pmlInstance.registerPhysicsMixin({
            type: 0,
            offset: 194624,
            value: 20000.0
        });
    };
}

export let polyMod = new FastCarMod();
