(function () {
    var {
        $$, nspaste, haz, nssvg,
        ssD, ssF,
        stdMod, rg, toreg,
    } = window.b$l.apptree({
        stdModExportList: { media_upcreate___part_of_medupcr_basic },
    });
    return;


    //=========================================================
    // //\\ updates and creates media
    //=========================================================
    function media_upcreate___part_of_medupcr_basic() {
        //:study-pars
        var modCurvPivots   = ssD.curvePivots;    //curve params
        var tC              = ssD.tC;             //point C curve param = vanish param
        //:run-time-pars
        var tB              = ssF.tB;

        var medCurvPivots      = modCurvPivots.map(pos => {
            return ssF.modelToMedia(pos);
        });
        var medRemoteCurPivots = ssD.modRemoteCurPivots.map(pos => {
            return ssF.modelToMedia(pos);
        });

        var pointA     = rg.A;
        var pointD     = rg.D;
        var pointE     = rg.E;

        rg.B.doWhiteKernel = true;
        rg.C.doWhiteKernel = true;
        rg.E.doWhiteKernel = true;

        var pointOd     = rg.d;
        var pointOe     = rg.e;

        //===================================================
        // \\// spawns study model from main parameters ssD
        //===================================================


        //==========================================
        // //\\ does paint view
        //      (in viewBox for SVG)
        //==========================================

        // //\\ paints curve with pivot points
        var mainCurve = toreg('mainCurve')();
        mainCurve.curveSvg = drawCurve(mainCurve.curveSvg, medCurvPivots, 'rgba( 0,255,0, 1 )');
        //the dragger of the curve's end needs a point here, in a tab that
        //hides pivotPoint2, too
        const endPivot = mainCurve.endPivot = mainCurve.endPivot || {};
        endPivot.medpos = medCurvPivots[2];
        endPivot.svgel = nssvg.createsOrUpdates({
            svgel: endPivot.svgel,
            parent: stdMod.svgScene,
            type: 'circle',
            fill: 'transparent',
            stroke: 'rgba(255,0,0,1)',
            'stroke-width': 1,
            cx: medCurvPivots[2][0],
            cy: medCurvPivots[2][1],
            r: 0.7,
        });

        //--------------------------------------------------------------
        // //\\ helps to draw hollow dragee-points on diagram
        //--------------------------------------------------------------
        $$.wrap(mainCurve.curveSvg).addClass('tostroke tp-_a_b_c');
        rg['pivotPoint1'].doWhiteKernel = true;
        rg['pivotPoint2'].doWhiteKernel = true;
        nspaste(rg.pivotPoint1.pos, modCurvPivots[1]);
        nspaste(rg.pivotPoint2.pos, modCurvPivots[2]);
        //--------------------------------------------------------------
        // \\// helps to draw hollow dragee-points on diagram
        //--------------------------------------------------------------

        var remoteCurve = toreg('remoteCurve')();
        remoteCurve.curveSvg = drawCurve(remoteCurve.curveSvg, medRemoteCurPivots, 'transparent');
        $$.wrap(remoteCurve.curveSvg)
            .addClass('tostroke tp-_abc')
            .toggleClass('undisplay', haz(remoteCurve, 'undisplay'))
            ;
        // \\// paints curve with two pivot points

        //------------------------------------------
        //  //\\ proof curved areas
        //------------------------------------------
        var wCCA = ssF.calculateCurvedArea;
        //api:calculateCurvedArea( rgId, pivots, tend, startPoint, endPoint )
        wCCA('area-Ace', medRemoteCurPivots,  tC, pointA.medpos, pointOe.medpos);
        wCCA('area-Abd', medRemoteCurPivots,  tB, pointA.medpos, pointOd.medpos);
        paintCurveArea('area-Ace', 'logic_phase--proof', '_ace');
        //.apparently makes this shape-element exclusively present in
        //.'logic_phase--proof' mode
        paintCurveArea('area-Abd', 'logic_phase--proof', '_abd');
        //------------------------------------------
        //  \\// proof curved areas
        //------------------------------------------

        //------------------------------------------
        //  //\\ given curved areas
        //------------------------------------------
        wCCA('area-ACE', medCurvPivots,       tC, pointA.medpos, pointE.medpos);
        wCCA('area-ABD', medCurvPivots,       tB, pointA.medpos, pointD.medpos);
        //.null makes this element present in all(?) theoreons
        paintCurveArea('area-ACE', null, '_a_c_e');
        paintCurveArea('area-ABD', null, '_a_b_d');
        //------------------------------------------
        //  \\// given curved areas
        //------------------------------------------

        //------------------------------------------
        //  //\\ proof linear areas
        //------------------------------------------
        paintLikeAGE('Age', 'logic_phase--proof', '_age');
        paintLikeAGE('Afd', 'logic_phase--proof', '_afd');
        //------------------------------------------
        //  \\// proof linear areas
        //------------------------------------------

        //==========================================
        // \\// does paint view
        //==========================================

        if (ssF.mediaModelInitialized) {
            var ww = stdMod.medD8D;
            ww && ww.updateAllDecPoints();
        }

        return;
        // \\//\\// ends imperative part of the module


        //draws a Bezier curve with three pivots
        function drawCurve(svgel, [A, B, C], stroke) {
            return nssvg.createsOrUpdates({
                svgel,
                parent: stdMod.svgScene,
                type: 'path',
                fill: 'transparent',
                stroke,
                'stroke-width': 1,
                d: `M${A[0]} ${A[1]} Q ${B[0]} ${B[1]} ${C[0]} ${C[1]}`,
            });
        }


        //==========================================
        // //\\ curved areas
        //==========================================
        function paintCurveArea(areaId, fullMode, topicGroup_decapitalized) {
            var area = rg[areaId];

            var lowCurve = rg[areaId].curve;

            var dd = '';
            dd += "M" + area.startPoint[0] + ' ' +
                        area.startPoint[1] + ' ';
            dd += "Q" +
                  lowCurve[1][0].toFixed(2) + ' ' + lowCurve[1][1].toFixed(2) + ' ' +
                  lowCurve[2][0].toFixed(2) + ' ' + lowCurve[2][1].toFixed(2) + ' ';
            dd += "L" +
                        area.endPoint[0] + ' ' +
                        area.endPoint[1] + ' ';

            area.mediael = nssvg.createsOrUpdates({
                svgel: area.mediael,
                type: 'path',
                d: dd,
                parent: stdMod.svgScene
            });
            fullMode = fullMode ? ' ' + fullMode : '';

            $$.wrap(area.mediael)
                .addClass(' tp-'+topicGroup_decapitalized + fullMode + ' tofill')
                .toggleClass('undisplay', haz(area, 'undisplay'))
                ;
        }
        //==========================================
        // \\// curved areas
        //==========================================


        //==========================================
        // //\\ linear areas
        //==========================================
        ///paints AGE-like area
        function paintLikeAGE(areaId, fullMode, topicGroup_decapitalized) {
            var area = rg[areaId];
            var vertices = area.vertices.map(pos => {
                return ssF.modelToMedia(pos);
            });
            area.mediael = nssvg.polyline({
                pivots: vertices,
                svgel: area.mediael,
                parent: stdMod.svgScene
            });
            $$.wrap(area.mediael)
                .addClass(`tp-${topicGroup_decapitalized} tofill`)
                .toggleClass('undisplay', haz(area, 'undisplay'))
                ;
        }
        //==========================================
        // \\// linear areas
        //==========================================
    }
    //=========================================================
    // \\// updates and creates media
    //=========================================================
})();
