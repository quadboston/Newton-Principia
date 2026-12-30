// Curves: draws them as svg polylines.
(function () {
    const {
        sn, haz, nssvg,
        ssF, sDomF, rg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            drawsCurve,
        },
    });
    return;


    // Draws the curve fun(t), or updates it.
    //   fun             returns the model position [x, y] for the parameter t
    //   name            of the curve in rg; by default, 'arc-AB' for points A and B
    //   cssClass        by default, the class of the curve's topic, 'tp-<name>'
    //   magnitude       magnifies the curve from the model's origin
    //
    //   stepsCount      number of points to draw
    //   addToStepCount  number of points to add; 1 reaches the end of the range,
    //                   as the first point is at its start
    //   start, step     first t and the distance to the next one; by default,
    //                   t goes from the x of pointA to the x of pointB
    function drawsCurve({
        fun,
        pointA,
        pointB,
        name = 'arc-' + pointA.pname + pointB.pname,
        cssClass = 'tp-' + name,
        magnitude = 1,
        stepsCount = 85,
        addToStepCount = 0,
        start = pointA.pos[0],
        step = (pointB.pos[0] - start) / stepsCount,
    }) {
        const curve = sn(name, rg);
        nssvg.curve({
            rgX: curve,
            svgel: haz(curve, 'svgel'),
            parent: stdMod.svgScene,
            curve: t => {
                const [x, y] = fun(t);
                return ssF.modelToMedia([x * magnitude, y * magnitude]);
            },
            start,
            step,
            stepsCount,
            addToStepCount,
            dontClose: true,
            stroke: sDomF.getFixedColor(name),
            'stroke-width': 2,
        });
        curve.svgel$
            .toggleClass('undisplay', haz(curve, 'undisplay'))
            .addClass('tostroke thickable ' + sDomF.toCssIdentifier(cssClass));
        return curve;
    }
})();
