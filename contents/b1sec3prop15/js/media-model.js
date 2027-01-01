// Draws the orbits and, in the proof, the rectangles contained by their axes.
// The shared code draws the points and lines of sconf.js.
(function () {
    const {
        ssF, toreg, rg, amode, stdMod,
    } = window.b$l.apptree({
        stdModExportList: { media_upcreate___before_basic },
    });
    return;


    function media_upcreate___before_basic() {
        const isProof = amode.logic_phase === 'proof';
        const isCorollary = amode.logic_phase === 'corollary';
        drawRectangle('outerRectangle', rg.orbits.outer, isProof);
        drawRectangle('innerRectangle', rg.orbits.inner, isProof);
        drawOrbit('circle', rg.orbits.circle, isCorollary);
        drawOrbit('outerOrbit', rg.orbits.outer, true);
        drawOrbit('innerOrbit', rg.orbits.inner, !isCorollary);
        stdMod.updateTimeSlider();
    }

    // drawsTriangle takes any number of corners
    function drawRectangle(name, orbit, isShown) {
        toreg(name)({ vertices: ssF.cornersOf(orbit), undisplay: !isShown });
        ssF.drawsTriangle(name, '', name);
    }

    function drawOrbit(name, orbit, isShown) {
        const stepsCount = 200;
        toreg(name)('undisplay', !isShown);
        ssF.drawsCurve({
            name,
            fun: angle => ssF.pointOfOrbit(orbit, angle),
            start: 0,
            step: 2 * Math.PI / stepsCount,
            stepsCount,
            addToStepCount: 1,
        });
    }
})();
