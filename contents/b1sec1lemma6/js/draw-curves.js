// Draws the curve of Lemmas 6, 7 and 8 and its arcs.
(function () {
    const {
        ssF, ssD, rg, toreg,
    } = window.b$l.apptree({
        ssFExportList: {
            drawCurveAndArc,
            drawMagnifiedArc,
        },
    });
    return;


    // Draws the arc from A to B, the whole curve to the right of A, and its
    // mirror image to the left.
    function drawCurveAndArc() {
        const fun = ssD.repoConf[ssD.repoConf.customFunction].fun;

        // The curve's parameter at B isn't the x of B when the curve is rotated,
        // so the arc's steps are set here to make it end at B.
        const stepsCount = 20;
        ssF.drawsCurve({
            name: 'arc-AB',
            fun,
            pointA: rg.A,
            pointB: rg.B,
            start: rg.A.pos[0],
            step: (rg.B.unrotatedParameterX - rg.A.pos[0]) / stepsCount,
            stepsCount,
            addToStepCount: 1,
        });

        // starts at A, because the curve's formula goes up to the left of A
        ssF.drawsCurve({
            name: 'curve-AB',
            fun,
            pointA: rg.A,
            pointB: rg.curveEnd,
            addToStepCount: 1,
        });

        ssF.drawsCurve({
            name: 'left-curve-AB',
            fun: ssD.repoConf[2].fun,
            pointA: rg.A,
            pointB: rg.curveLeftEnd,
            addToStepCount: 1,
        });
    }

    // Draws the arc Ab of Lemmas 7 and 8: the arc AB magnified from A.
    function drawMagnifiedArc(stepsCount) {
        // the end of the arc AB before the curve is rotated and magnified
        const arcEnd = toreg('derotated_b')('pos', [rg.B.unrotatedParameterX, 0])();
        ssF.drawsCurve({
            name: 'arc-Ab',
            fun: ssD.repoConf[ssD.repoConf.customFunction].fun,
            pointA: rg.A,
            pointB: arcEnd,
            magnitude: rg.magnitude.value,
            stepsCount,
            addToStepCount: 1,
        });
    }
})();
