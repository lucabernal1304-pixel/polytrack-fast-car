import { PolyMod, MixinType, SettingType } from "https://cdn.polymodloader.com/cb/PolyTrackMods/PolyModLoader/0.6.3/PolyTypes.js";

console.log("[FastCarMod] File loaded!");

class FastCarMod extends PolyMod {
    constructor() {
        super();
        this.timeScale = 0.5;       // 0.5x time speed (50% slow-mo)
        this.engineForce = 12000.0; // 3x vanilla engine force (4000 -> 12000)
    }

    preInit = (pmlInstance) => {
        console.log("[FastCarMod] Registering 3x WASM engine boost...");

        // Patch engine force (vanilla = 4000 -> 12000 for 3x engine power)
        pmlInstance.registerPhysicsMixin({
            type: 0,
            offset: 194624,
            value: this.engineForce
        });

        // Optional: Register Time Scale slider in PolyModLoader Settings
        if (pmlInstance.registerSetting) {
            pmlInstance.registerSetting({
                id: "fastcar_timescale",
                name: "Time Scale",
                type: SettingType.SLIDER,
                min: 0.1,
                max: 2.0,
                step: 0.05,
                default: 0.5,
                onChange: (val) => {
                    this.timeScale = val;
                }
            });
        }
    };

    init = (pmlInstance) => {
        // Scale requestAnimationFrame timestamps (drives PolyTrack's main game & physics delta)
        const origRAF = window.requestAnimationFrame.bind(window);
        let lastRealTs = null;
        let virtualTs = null;

        window.requestAnimationFrame = (callback) => {
            return origRAF((realTs) => {
                if (lastRealTs === null) {
                    lastRealTs = realTs;
                    virtualTs = realTs;
                } else {
                    const delta = realTs - lastRealTs;
                    lastRealTs = realTs;
                    virtualTs += delta * this.timeScale;
                }
                callback(virtualTs);
            });
        };

        // Also scale Date.now() in case the timer or worker sync checks wall-clock delta
        const origDateNow = Date.now.bind(Date);
        let lastRealDate = origDateNow();
        let virtualDate = lastRealDate;

        Date.now = () => {
            const now = origDateNow();
            const delta = now - lastRealDate;
            lastRealDate = now;
            virtualDate += delta * this.timeScale;
            return Math.floor(virtualDate);
        };

        // Live hotkeys: [ = slower, ] = faster, \ = toggle 0.5x / 1.0x
        window.addEventListener("keydown", (e) => {
            if (e.key === "[") {
                this.timeScale = Math.max(0.1, +(this.timeScale - 0.1).toFixed(2));
                console.log(`[FastCarMod] Time Scale: ${this.timeScale}x`);
            } else if (e.key === "]") {
                this.timeScale = Math.min(2.0, +(this.timeScale + 0.1).toFixed(2));
                console.log(`[FastCarMod] Time Scale: ${this.timeScale}x`);
            } else if (e.key === "\\") {
                this.timeScale = this.timeScale === 1.0 ? 0.5 : 1.0;
                console.log(`[FastCarMod] Time Scale toggled to: ${this.timeScale}x`);
            }
        });
    };
}

export let polyMod = new FastCarMod();
