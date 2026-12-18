console.log("[FastCarMod] File loaded!");

class FastCarMod {
    modID = "fastcarmod";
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

    init = (pmlInstance) => {
        console.log("[FastCarMod] init() ran");
    };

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
