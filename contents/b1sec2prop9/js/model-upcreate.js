(function () {
    var { $$, nsmethods, nssvg, mat,
        ssF, ssD, stdMod, sconf, rg, toreg, }
        = window.b$l.apptree({ stdModExportList: { model_upcreate, }, });
    return;


    ///****************************************************
    /// model scenario
    /// is required; to skip define as ()=>{};
    ///****************************************************
    function model_upcreate() {
        stdMod.builds_force_plusQ_minusQ_and_related();
        const q2xy = stdMod.q2xy;
        var Porb = ssD.qIndexToOrbit[rg.P.qix];

        rg.P.pos[0] = Porb.posBody[0];
        rg.P.pos[1] = Porb.posBody[1];
        var rr0 = rg.P.pos;
        var posCenterOfForces = rg.S.pos;
        var Qpos = q2xy(Porb.plusQ);
        rg.Q.pos[0] = Qpos[0];
        rg.Q.pos[1] = Qpos[1];

        // for debugging
        // const angleSP = Math.atan2( rr0[1] - posCenterOfForces[1],
        //                             rr0[0] - posCenterOfForces[0] );
        // const angleSQ = Math.atan2( Qpos[1] - posCenterOfForces[1],
        //                             Qpos[0] - posCenterOfForces[0] );
        // const anglePSQ = angleSQ - angleSP;
        // console.log( 'Angle PSQ: ' + (anglePSQ * 180 / Math.PI).toFixed(2) + ' degrees' );

        // **api-input---plane-curve-derivatives
        var {
            centerOfCurvature,
            radiusOfCurvature,
            curvatureChordSecondPoint,
            projectionOfCenterOnTangent,
            uTangential,
        } = Porb;
        var Rc = radiusOfCurvature;

        //================================================
        // //\\ arc, sagittae and related (both Solutions tabs)
        //================================================
        //R = parallel-projection of Q to tangent
        var wwR = mat.linesCross(
            uTangential, rr0, //direction, start
            [rr0[0]-posCenterOfForces[0],
             rr0[1]-posCenterOfForces[1]], rg.Q.pos, //direction, start
        );
        rg.R.pos[0] = wwR[0];
        rg.R.pos[1] = wwR[1];

        //T = perp. from Q to radius-vector
        var wwT = mat.dropPerpendicular(rg.Q.pos, posCenterOfForces, rr0);
        rg.T.pos[0] = wwT[0];
        rg.T.pos[1] = wwT[1];
        //================================================
        // \\// arc, sagittae and related
        //================================================

        //================================================
        // //\\ curvature circle (Another solution tab)
        //================================================
        rg.V.pos[0] = curvatureChordSecondPoint[0];
        rg.V.pos[1] = curvatureChordSecondPoint[1];
        rg.Y.pos[0] = projectionOfCenterOnTangent[0];
        rg.Y.pos[1] = projectionOfCenterOnTangent[1];

        var RCmedpos = ssF.mod2inn(centerOfCurvature, stdMod);
        var RRmedpos = sconf.mod2inn_scale * Rc;

        //todo nearly bug: why create svg and set cls every time?
        var curvatureCircleName = 'curvatureCircle';
        var rgCurvatureCircle = toreg(curvatureCircleName)();
        rgCurvatureCircle.svgel = nssvg.u({
            svgel: rgCurvatureCircle.svgel,
            parent: stdMod.mmedia,
            type: 'circle',
            fill: 'transparent',
            'stroke-width': '1',
            cx: RCmedpos[0],
            cy: RCmedpos[1],
            r: RRmedpos,
        });
        $$.$(rgCurvatureCircle.svgel).addClass(
            //tostroke thickable ... what is thickable
            'tostroke tp-' + nsmethods.toCssIdentifier(curvatureCircleName)
        );
        rgCurvatureCircle.svgel.style.display =
            rgCurvatureCircle.undisplay ? 'none' : 'block';
        //================================================
        // \\// curvature circle
        //================================================

        //================================================
        // //\\ highlightable arc PQ (Solution tab)
        //================================================
        var cfun = stdMod.q2xy;
        let Qrev = JSON.parse(JSON.stringify(rg.Q)); // deep copies
        let Prev = JSON.parse(JSON.stringify(rg.P));
        let qQ = stdMod.xyToQ(rg.Q.pos[0], rg.Q.pos[1]);
        let qP = stdMod.xyToQ(rg.P.pos[0], rg.P.pos[1]);
        Qrev.pos[0] = qQ; //adjusted values to ensure arc lines up with points
        Prev.pos[0] = qP;

        ssF.paintsCurve({
                //rgName    : will become 'arc-QP',
                fun: cfun,
                pointA: Qrev,
                pointB: Prev,
                mmedia: stdMod.mmedia,
        });
        //================================================
        // \\// highlightable arc PQ
        //================================================

        //================================================
        // //\\ decorations
        // //\\ graph
        //------------------------------------------------
        //stdMod.graph.graphArrayMask[1] =
        //       ssD.solvable && !ssD.doMaskSagitta;

        {
            //y max stays at 1, or rises to the estimated force at P when
            //that's higher; graph y values are forces divided by
            //actualForceMaxCurrent * GRAPH_Y_UNIT
            const Y_MAX_USUAL = 1;
            const yEstimatedAtP = Math.abs(Porb.estimatedForce) /
                (ssD.actualForceMaxCurrent * sconf.GRAPH_Y_UNIT);
            let graphArg = {
                yMin: 0,
                yMax: Math.max(Y_MAX_USUAL, yEstimatedAtP),
                //drawDecimalY : true,
                //drawDecimalX : false,
                //printAxisXDigits : bonus,
                //printAxisYDigits : true,
            }
            stdMod.graph.drawsGraph(graphArg);
        }
        //------------------------------------------------
        // \\// graph
        //------------------------------------------------
    }
})();
