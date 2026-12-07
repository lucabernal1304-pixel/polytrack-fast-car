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
            mixinType: MixinType.HEAD,
            function: function () {
                let timeScale = 0.5;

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

                self.addEventListener("message", (e) => {
                    if (e.data && e.data.fastCarTimeScale !== undefined) {
                        timeScale = e.data.fastCarTimeScale;
                    }
                });
            }
        });
    };

    init = (pmlInstance) => {
        let timeScale = 0.5;
        const workers = new Set();
        const OrigWorker = window.Worker;

        window.Worker = function (...args) {
            const w = new OrigWorker(...args);
            workers.add(w);
            setTimeout(() => w.postMessage({ fastCarTimeScale: timeScale }), 500);
            return w;
        };
        window.Worker.prototype = OrigWorker.prototype;

        const setTimeScale = (val) => {
            timeScale = val;
            console.log("[FastCarMod] Time Scale:", timeScale + "x");
            for (const w of workers) {
                try {
                    w.postMessage({ fastCarTimeScale: timeScale });
                } catch (err) {}
            }
        };

        window.addEventListener("keydown", (e) => {
            if (e.key === "[") {
                setTimeScale(Math.max(0.1, +(timeScale - 0.1).toFixed(2)));
            } else if (e.key === "]") {
                setTimeScale(Math.min(2.0, +(timeScale + 0.1).toFixed(2)));
            } else if (e.key === "\\") {
                setTimeScale(timeScale === 1.0 ? 0.5 : 1.0);
            }
        });
    };
}

export let polyMod = new FastCarMod();
