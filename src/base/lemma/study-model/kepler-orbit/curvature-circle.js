//The circle which fits the curve best at P.
(function () {
    const {
        $$, nssvg, sconf, ssF, stdMod, rg,
    } = window.b$l.apptree({
        stdModExportList: {
            drawCurvatureCircle,
        },
    });
    return;


    //Porb is the orbit point at P.  The circle is hidden by
    //rg.curvatureCircle.undisplay, and where the curve is straight, since
    //it's infinitely large there.
    function drawCurvatureCircle(Porb) {
        const circle = rg.curvatureCircle;
        const isStraight = stdMod.isStraightAt(Porb);
        if (!isStraight) {
            const [cx, cy] = ssF.modelToMedia(Porb.centerOfCurvature);
            circle.svgel = nssvg.createsOrUpdates({
                svgel: circle.svgel,
                parent: stdMod.svgScene,
                type: 'circle',
                fill: 'transparent',
                'stroke-width': '1',
                cx,
                cy,
                r: sconf.mod2inn_scale * Porb.radiusOfCurvature,
            });
            //the topic gives the circle its color
            $$.wrap(circle.svgel).addClass('tp-curvature_circle tostroke');
        }
        if (circle.svgel) {
            circle.svgel.style.display =
                circle.undisplay || isStraight ? 'none' : 'block';
        }
    }
})();
