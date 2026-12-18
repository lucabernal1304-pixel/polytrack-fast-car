console.log("[FastCarMod] File loaded!");

class FastCarMod {
    modID = "fastcarmod";
    #loaded = false;

    get isLoaded() {
        return this.#loaded;
    }

    get loaded() {
        return this.#loaded;
    }

    set loaded(state) {
        this.#loaded = Boolean(state);
    }

    setLoaded(state) {
        this.#loaded = Boolean(state);
    }

    preInit(pmlInstance) {
        console.log("[FastCarMod] preInit() running...");
        pmlInstance.registerPhysicsMixin({
            type: 0,
            offset: 194624,
            value: 20000.0
        });
    }

    init(pmlInstance) {
        console.log("[FastCarMod] init() running...");
    }

    postInit() {}
    onGameLoad() {}
    errorInit() {}
}

export let polyMod = new FastCarMod();
