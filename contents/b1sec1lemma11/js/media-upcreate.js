(function () {
    var {
        $$, nsmethods, rg,
        ssF, ssD, sconf,
        stdMod, toreg, nssvg
    } = window.b$l.apptree({
        stdModExportList: {
            media_upcreate___before_basic,
            media_upcreate___part_of_medupcr_basic,
        },
    });
    return;


    //=========================================================
    // //\\ lemma custom addons
    //=========================================================
    // the whole curve, below everything else in the diagram
    function media_upcreate___before_basic() {
        ssF.drawsCurve({
            name: 'curve-AB',
            fun: ssD.repoConf[0].fun,
            pointA: rg.A,
            pointB: rg.B,
            addToStepCount: 1,
        });
    }

    function media_upcreate___part_of_medupcr_basic() {
        paintCurveFromAto(rg.b);
        paintCurveFromAto(rg.B);
        paintCircle();

        function paintCurveFromAto(endPoint) {
            ssF.drawsCurve({
                fun: ssD.repoConf[0].fun,
                pointA: rg.A,
                pointB: endPoint,
                addToStepCount: 1,
            });
        }

        function paintCircle() {
            const circleName = 'circleJA';
            var rgCircle = toreg(circleName)();
            const centerPos = ssF.modelToMedia(rg.J.pos);
            const radius = sconf.mod2inn_scale * calcRadius();
            rgCircle.svgel = nssvg.createsOrUpdates({
                svgel: rgCircle.svgel,
                parent: stdMod.svgScene,
                type: 'circle',
                stroke: rg.circleJA.pcolor,
                fill: 'transparent',
                'stroke-width': '1',
                cx: centerPos[0],
                cy: centerPos[1],
                r: radius,
            });
            $$.wrap(rgCircle.svgel).addClass(
                'tp-' + nsmethods.toCssIdentifier(circleName) +
                ' tostroke'
            );

            function calcRadius(center = rg.J.pos, pointOnCircle = rg.A.pos) {
                const dx = pointOnCircle[0] - center[0];
                const dy = pointOnCircle[1] - center[1];
                const radius = Math.hypot(dx, dy);
                return radius;
            }
        }
    }
    //=========================================================
    // \\// lemma custom addons
    //=========================================================
})();
