import { PolyMod, MixinType, SettingType } from "https://cdn.polymodloader.com/cb/PolyTrackMods/PolyModLoader/0.6.3/PolyTypes.js";

console.log("[FastCarMod] File loaded!");

class FastCarMod extends PolyMod {
    preInit = (pmlInstance) => {
        console.log("[FastCarMod] preInit() registering WASM engine boost & checkpoint bypass...");

        // 1. Your original engine force boost (vanilla = 4000 -> 10000)
        pmlInstance.registerPhysicsMixin({
            type: 0,
            offset: 194624,
            value: 10000.0
        });

        // 2. Strip checkpoint detectors (detector.type === 0) from trackParts sent to the physics worker
        const origPostMessage = Worker.prototype.postMessage;
        Worker.prototype.postMessage = function (msg, ...rest) {
            if (msg && msg.messageType === 0 && Array.isArray(msg.trackParts)) {
                for (const part of msg.trackParts) {
                    if (part.detector && part.detector.type === 0) {
                        part.detector = null;
                    }
                }
                console.log("[FastCarMod] Removed checkpoint detectors from physics init!");
            }
            return origPostMessage.call(this, msg, ...rest);
        };
    };
}

export let polyMod = new FastCarMod();
