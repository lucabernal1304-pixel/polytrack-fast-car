import { PolyMod, MixinType, SettingType } from "https://cdn.polymodloader.com/cb/PolyTrackMods/PolyModLoader/0.6.3/PolyTypes.js";

console.log("[FastCarMod] File loaded!");

class FastCarMod extends PolyMod {
    preInit = (pmlInstance) => {
        pmlInstance.registerPhysicsMixin({
            type: 0,
            offset: 194624,
            value: 12000.0
        });

        pmlInstance.registerSimWorkerMixin({
            type: MixinType.INSERT,
            token: '"use strict";',
            func: function () {
                const timeScale = 0.5;

                const origPerfNow = performance.now.bind(performance);
                let lastPerf = origPerfNow();
                let virtPerf = lastPerf;
                performance.now = () => {
                    const now = origPerfNow();
                    const dt = now - lastPerf;
                    lastPerf = now;
                    virtPerf += dt * timeScale;
                    return virtPerf;
                };

                const origDateNow = Date.now.bind(Date);
                let lastDate = origDateNow();
                let virtDate = lastDate;
                Date.now = () => {
                    const now = origDateNow();
                    const dt = now - lastDate;
                    lastDate = now;
                    virtDate += dt * timeScale;
                    return Math.floor(virtDate);
                };

                const origSetTimeout = self.setTimeout.bind(self);
                self.setTimeout = (fn, delay, ...args) => {
                    return origSetTimeout(fn, (delay || 0) / timeScale, ...args);
                };
            }
        });
    };
}

export let polyMod = new FastCarMod();
