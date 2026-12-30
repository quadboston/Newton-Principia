// The curve of the force, through the points which the reader can drag.
(function () {
    const {
        $$, mat, nssvg, haz,
        ssF, toreg,
        stdMod, sconf,
    } = window.b$l.apptree({
        stdModExportList: {
            buildForceCurve,
        },
    });
    const STEPS_COUNT = 1000;
    return;


    // Finds the curve through sconf.originalPoints.curvePivots, and draws it.
    // rg['approximated-curve'] gets its points and the function draw, which
    // draws it again after the diagram has moved.
    function buildForceCurve() {
        // the force depends on the height, so x and y are swapped here
        const pivots = sconf.originalPoints.curvePivots.map(({ rgX }) => {
            const [x, y] = rgX.pos;
            return [y, x];
        });
        const polynomial = mat.newtonPolynomial(pivots);

        const start = pivots[0][0];
        const step = (pivots[pivots.length - 1][0] - start) / STEPS_COUNT;
        const curvePoints = [];
        for (let ix = 0; ix <= STEPS_COUNT; ix++) {
            const y = start + step * ix;
            curvePoints.push([polynomial.valueAt(y), y]);
        }

        const curve = toreg('approximated-curve')({ curvePoints, draw })();
        draw();


        function draw() {
            curve.polylineSvg = nssvg.polyline({
                pivots: curvePoints.map(ssF.modelToMedia),
                svgel: haz(curve, 'polylineSvg'),
                parent: stdMod.svgScene,
            });
            $$.wrap(curve.polylineSvg).addClass('tostroke thickable tp-force');
        }
    }
})();
