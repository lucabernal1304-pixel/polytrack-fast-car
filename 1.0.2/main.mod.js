import { PolyMod, MixinType, SettingType } from "https://cdn.polymodloader.com/cb/PolyTrackMods/PolyModLoader/0.6.3/PolyTypes.js";

class FastCarMod extends PolyMod {
    constructor() {
        super();
        this.timeScale = 1.0;      // 1.0 = normal, 0.5 = half speed, 0.25 = quarter speed
        this.engineForce = 12000.0; // Base WASM engine force (vanilla is 4000.0)
    }

    preInit = (pmlInstance) => {
        // 1. Keep your WASM engine boost so the car has high acceleration & top speed
        pmlInstance.registerPhysicsMixin({
            type: 0, // PhysicsMixinType.PATCH_F32
            offset: 194624,
            value: this.engineForce
        });

        // 2. Register a live Time Scale slider in PolyModLoader Settings
        if (pmlInstance.registerSetting) {
            pmlInstance.registerSetting({
                id: "fastcar_timescale",
                name: "Time Scale (Slow-Mo)",
                type: SettingType.SLIDER,
                min: 0.1,
                max: 2.0,
                step: 0.05,
                default: 1.0,
                onChange: (val) => {
                    this.timeScale = val;
                }
            });
        }
    };

    init = (pmlInstance) => {
        // 3. Virtual clock wrapper for performance.now()
        // Scaling delta time slows down the simulation worker ticks AND the race timer
        const realPerfNow = performance.now.bind(performance);
        let lastRealTime = realPerfNow();
        let virtualTime = lastRealTime;

        performance.now = () => {
            const now = realPerfNow();
            const delta = now - lastRealTime;
            lastRealTime = now;
            virtualTime += delta * this.timeScale;
            return virtualTime;
        };

        // 4. Quick hotkeys to adjust time scale mid-run ([ = slower, ] = faster, \ = reset)
        window.addEventListener("keydown", (e) => {
            if (e.key === "[") {
                this.timeScale = Math.max(0.1, +(this.timeScale - 0.1).toFixed(2));
                console.log(`[FastCarMod] Time Scale: ${this.timeScale}x`);
            } else if (e.key === "]") {
                this.timeScale = Math.min(2.0, +(this.timeScale + 0.1).toFixed(2));
                console.log(`[FastCarMod] Time Scale: ${this.timeScale}x`);
            } else if (e.key === "\\") {
                this.timeScale = 1.0;
                console.log("[FastCarMod] Time Scale reset to 1.0x");
            }
        });
    };
}

export let polyMod = new FastCarMod();
