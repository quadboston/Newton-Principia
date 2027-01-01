// What Proposition 2 adds to the code of Proposition 1, which it uses.
// In its corollary, the force at B also has a part perpendicular to SB: it
// brings the body to C′ (Cprime) instead of C, and V to V′ (Vprime).
(function () {
    const {
        sconf, nspaste, capture, ssD, ssF,
    } = window.b$l.apptree({ ssFExportList: { setsProp2Settings } });
    ssD.prop2TopicColors = prop2TopicColors;
    return;


    // called by b1sec2prop1/js/sconf.js
    function setsProp2Settings() {
        const timeStep = sconf.initialTimeStep;
        sconf.mediaBgImage = '../../b1sec2prop1/js/img/b1s2p1t1.png';

        // see b1sec2prop1/js/captured-states.js
        nspaste(capture, {
            'initial-state': {
                timeSlider: { value: 5.0001 * timeStep },
            },
            corollary: {
                isModelRevealed: true,
                timeSlider: { value: 7.0001 / 4 * timeStep },
                dtSlider: { value: timeStep },
            },
        });
        ssD.tabStates = [
            {
                // for a page which opens at the proof
                when: () => !ssF.mediaModelInitialized,
                captured: 'initial-state',
            },
            {
                when: ({ logic_phase }) => ['claim', 'scholium'].includes(logic_phase),
                captured: 'initial-state',
            },
            {
                when: ({ logic_phase }) => logic_phase === 'proof',
                rg: {
                    dtSlider: { value: timeStep },
                    // shows Dd and the triangle SCD
                    timeSlider: { value: 3.2 },
                },
            },
            {
                when: ({ logic_phase }) => logic_phase === 'corollary',
                captured: 'corollary',
            },
        ];
    }

    function prop2TopicColors({ deviationColor, deviationAreaColor }) {
        return {
            Cprime: deviationColor,
            cCprime: deviationColor,
            CCprime: deviationColor,
            SCprime: deviationColor,
            BCprime: deviationColor,
            SBCprime: deviationAreaColor,
            Vprime: deviationColor,
            VVprime: deviationColor,
            BVprime: deviationColor,
        };
    }
})();
