// The states of the diagram which the links in the text, the tabs and the
// corollaries of Proposition 1 bring up.
(function () {
    const {
        nspaste, capture, sconf, ssD,
    } = window.b$l.apptree({ ssFExportList: { setsProp1CapturedStates } });
    return;


    // A state lists new values of registered objects: a link with the class
    // "id-1-0" in the text copies the values of the state "1-0" to rg.
    // showsFrom and showsUntil tell when a shape shows, see shows-shapes.js.
    // A, the velocity at A and the forces are the reader's: they stay as they
    // are, so that the reader can take a changed orbit to other tabs.
    function setsProp1CapturedStates() {
        const timeStep = sconf.initialTimeStep;
        const shown = { showsFrom: 0, showsUntil: Infinity };
        const hidden = { showsFrom: Infinity, showsUntil: -1 };

        nspaste(capture, {
            // "the first part of the time" and the texts after it
            '1-0': atTime(1.01),
            '1-1': atTime(1.26),
            '1-2': atTime(1.51),
            '1-3': atTime(1.751),
            '1-C': atTime(3.01),
            '1-D': atTime(4.01),
            '1-E': atTime(5.01),
            'more-triangles': {
                // brings more of the triangles into view
                linkVelocity: {
                    value: [
                        0.15653007129470273 / timeStep,
                        0.9876731933086345 / timeStep,
                    ],
                },
                dtSlider: { value: sconf.manyTrianglesTimeStep },
                timeSlider: {
                    value: sconf.manyTrianglesCount * sconf.manyTrianglesTimeStep,
                },
            },

            'initial-state': atTime(5.01),
            'corollary-1': {
                ...atTime(4),
                // the perpendicular to the tangent
                P: shown, T: shown, SP: shown, TP: shown,
            },
            'corollary-2': atTime(2.9897076114077104),
            'corollary-3': atTime(5.1),
            'corollary-4': {
                ...atTime(5.3),
                // the chords and the sagittas
                AC: { showsFrom: 10, showsUntil: Infinity },
                BU: { showsFrom: 10, showsUntil: Infinity },
                DF: { showsFrom: 21, showsUntil: Infinity },
                EW: { showsFrom: 21, showsUntil: Infinity },
            },
        });

        // what to do when a tab or a corollary opens, see diagram-states.js
        ssD.tabStates = [
            {
                when: () => true,
                rg: {
                    AC: hidden, BU: hidden, DF: hidden, EW: hidden,
                    P: hidden, T: hidden, SP: hidden, TP: hidden,
                    Z: { showsUntil: -1 },
                    ABCV: { showsUntil: -1 },
                    DEFZ: { showsUntil: -1 },
                },
            },
            {
                when: ({ subessay }) => ['cor-2', 'cor-3', 'cor-4'].includes(subessay),
                rg: {
                    Z: { showsUntil: Infinity },
                    ABCV: { showsUntil: Infinity },
                    DEFZ: { showsUntil: Infinity },
                },
            },
            {
                when: ({ logic_phase }) => logic_phase === 'proof',
                captured: '1-0',
            },
            {
                when: ({ logic_phase }) => logic_phase !== 'proof',
                captured: 'initial-state',
            },
            { when: ({ subessay }) => subessay === 'cor-1', captured: 'corollary-1' },
            { when: ({ subessay }) => subessay === 'cor-2', captured: 'corollary-2' },
            { when: ({ subessay }) => subessay === 'cor-3', captured: 'corollary-3' },
            { when: ({ subessay }) => subessay === 'cor-4', captured: 'corollary-4' },
        ];
    }

    // the time is in time steps, and Δt is the one at the start
    function atTime(steps) {
        return {
            timeSlider: { value: steps * sconf.initialTimeStep },
            dtSlider: { value: sconf.initialTimeStep },
            linkVelocity: { value: null },
        };
    }
})();
