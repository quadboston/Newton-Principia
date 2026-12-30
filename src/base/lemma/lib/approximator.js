(function () {
    const {
        $$, mat, nssvg, haz,
        ssF, toreg,
        stdMod, sconf,
    } = window.b$l.apptree({
        stdModExportList: {
            pointsArr_2_singleDividedDifferences,
        },
    });
    return;


    ///*********************************************************
    ///Does:   approximates and paints the curve through the
    ///        points sconf.originalPoints.curvePivots
    ///*********************************************************
    function pointsArr_2_singleDividedDifferences() {
        //x and y are swapped here: the curve is a function of the height
        const pivots = sconf.originalPoints.curvePivots.map(({ rgX }) => {
            const [x, y] = rgX.pos;
            return [y, x];
        });
        const polynomial = mat.newtonPolynomial(pivots);

        const STEPS_COUNT = 1000;
        const start = pivots[0][0];
        const step = (pivots[pivots.length - 1][0] - start) / STEPS_COUNT;
        const curvePoints = [];
        for (let ix = 0; ix <= STEPS_COUNT; ix++) {
            const y = start + step * ix;
            curvePoints.push([polynomial.valueAt(y), y]);
        }

        const curve = toreg('approximated-curve')({ curvePoints, poly2svg })();
        poly2svg();


        function poly2svg() {
            curve.polylineSvg = nssvg.polyline({
                pivots: curvePoints.map(ssF.modelToMedia),
                svgel: haz(curve, 'polylineSvg'),
                parent: stdMod.svgScene,
            });
            $$.wrap(curve.polylineSvg).addClass('tostroke thickable tp-force');
        }
    }
})();
