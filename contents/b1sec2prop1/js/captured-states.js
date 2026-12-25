// The states of the diagram which the links in the text, the tabs and the
// corollaries of Proposition 1 bring up.
(function () {
    const {
        nspaste, capture, sconf,
    } = window.b$l.apptree({ ssFExportList: { setsProp1CapturedStates } });
    return;


    // A state lists new values of registered objects: a link with the class
    // "id-1-0" in the text copies the values of the state "1-0" to rg.
    // showsFrom and showsUntil tell when a shape shows, see shows-shapes.js.
    function setsProp1CapturedStates() {
        const timeStep = sconf.initialTimeStep;
        const positionA = { pos: [2.4846663769760875, -0.010267216433785486] };
        const speeds = {
            vect: [[0.2618140190615299 / timeStep, 0.9651183447758357 / timeStep]],
        };
        const shown = { showsFrom: 0, showsUntil: Infinity };
        const hidden = { showsFrom: Infinity, showsUntil: -1 };

        nspaste(capture, {
            // "the first part of the time" and the texts after it
            '1-0': { ...atTime(1.01), A: positionA, speeds },
            '1-1': atTime(1.26),
            '1-2': atTime(1.51),
            '1-3': atTime(1.751),
            '1-C': atTime(3.01),
            '1-D': atTime(4.01),
            '1-E': atTime(5.01),
            'more-triangles': {
                speeds: {
                    vect: [[
                        0.15653007129470273 / timeStep,
                        0.9876731933086345 / timeStep,
                    ]],
                },
                dtSlider: { value: sconf.manyTrianglesTimeStep },
                timeSlider: {
                    value: sconf.manyTrianglesCount * sconf.manyTrianglesTimeStep,
                },
            },

            'initial-state': { ...atTime(5.01), A: positionA, speeds },
            'corollary-1': {
                ...atTime(4),
                A: positionA,
                'diagram-panner': { achieved: { achieved: [47, 611] } },
                // the perpendicular to the tangent
                P: shown, T: shown, SP: shown, TP: shown,
            },
            'corollary-2': { ...atTime(2.9897076114077104), A: positionA, speeds },
            'corollary-3': { ...atTime(5.1), A: positionA, speeds },
            'corollary-4': {
                ...atTime(5.3),
                A: positionA,
                speeds,
                // the chords and the sagittas
                AC: { showsFrom: 10, showsUntil: Infinity },
                BU: { showsFrom: 10, showsUntil: Infinity },
                DF: { showsFrom: 21, showsUntil: Infinity },
                EW: { showsFrom: 21, showsUntil: Infinity },
            },

            // What to do when a tab or a corollary opens: each entry has a
            // condition, which subessay-amode-2-lemma.js evaluates as code,
            // values to copy to rg and the state to bring up. If several
            // conditions are true, the last state counts.
            __amode2rgstate: [
                ['true', {
                    rg: {
                        AC: hidden, BU: hidden, DF: hidden, EW: hidden,
                        P: hidden, T: hidden, SP: hidden, TP: hidden,
                        Z: { showsUntil: -1 },
                        ABCV: { showsUntil: -1 },
                        DEFZ: { showsUntil: -1 },
                    },
                }],
                ["subessay === 'cor-2' || subessay === 'cor-3' || subessay === 'cor-4'", {
                    rg: {
                        Z: { showsUntil: Infinity },
                        ABCV: { showsUntil: Infinity },
                        DEFZ: { showsUntil: Infinity },
                    },
                }],
                ["logic_phase === 'proof'", { captured: '1-0' }],
                ["logic_phase !== 'proof'", { captured: 'initial-state' }],
                ["subessay === 'cor-1'", { captured: 'corollary-1' }],
                ["subessay === 'cor-2'", { captured: 'corollary-2' }],
                ["subessay === 'cor-3'", { captured: 'corollary-3' }],
                ["subessay === 'cor-4'", { captured: 'corollary-4' }],
            ],
        });
    }

    // the time is in time steps, and Δt is the one at the start
    function atTime(steps) {
        return {
            timeSlider: { value: steps * sconf.initialTimeStep },
            dtSlider: { value: sconf.initialTimeStep },
        };
    }
})();
