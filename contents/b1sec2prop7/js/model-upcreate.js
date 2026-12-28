(function () {
    var { mat, ssD, stdMod, amode, sconf,
        rg, mcurve, nspaste, } = window.b$l.apptree({ stdModExportList: {
            model_upcreate, }, });
    return;


    ///****************************************************
    /// model scenario
    /// is required; to skip define as ()=>{};
    ///****************************************************
    function model_upcreate() {
        const q2xy = stdMod.q2xy;
        const solvable = ssD.solvable;
        const Porb = ssD.qIndexToOrbit[rg.P.qix];
        var {
            centerOfCurvature,
            curvatureChordSecondPoint, projectionOfCenterOnTangent,
            uTangential,
            posBody,
        } = Porb;
        rg.P.q = Porb.q;
        rg.P.pos[0] = posBody[0];
        rg.P.pos[1] = posBody[1];
        const rr0 = rg.P.pos;
        const posCenterOfForces = rg.S.pos;

        if (solvable) {
            const rrplus = Porb.rrplus;
            const rrminus = Porb.rrminus;
            rg.Q.q = Porb.plusQ;
            rg.Q.q_minus = Porb.minusQ;
            rg.Q.pos[0] = rrplus[0];
            rg.Q.pos[1] = rrplus[1];
            const chord = rg.chord = [rrplus[0] - rrminus[0], rrplus[1] - rrminus[1],];
            rg.chord2 = chord[0]*chord[0]+chord[1]*chord[1];

            //R = parallel-projection of Q to tangent
            var RR = mat.linesCross(
                uTangential, rr0, //direction, start
                [rr0[0]-posCenterOfForces[0],
                 rr0[1]-posCenterOfForces[1]], rg.Q.pos, //direction, start
            );
            rg.R.pos[0] = RR[0];
            rg.R.pos[1] = RR[1];
            //T = perp. from Q to radius-vector
            var TT = mat.dropPerpendicular(rg.Q.pos, posCenterOfForces, rr0);
            rg.T.pos[0] = TT[0];
            rg.T.pos[1] = TT[1];

            //------------------------------------------------
            // //\\ L
            //------------------------------------------------
            const qix = stdMod.gets_orbit_closest_point(curvatureChordSecondPoint);
            if (qix != null) {
                const qV = ssD.qIndexToOrbit[qix]?.q;
                if (qV != null) {
                    const qL = qV - (rg.Q.q - rg.P.q);
                    const L = q2xy(qL);
                    rg.L.pos[0] = L[0];
                    rg.L.pos[1] = L[1];
                }
            }
            //------------------------------------------------
            // \\// L
            //------------------------------------------------

            var Z = mat.linesCross(
                uTangential,
                rg.P.pos,
                [rg.Q.pos[0]-rg.T.pos[0], rg.Q.pos[1]-rg.T.pos[1],],
                rg.T.pos,
            );
            rg.Z.pos[0] = Z[0];
            rg.Z.pos[1] = Z[1];
        }

        //================================================
        // //\\ curvature circle
        //================================================
        rg.C.pos[0] = centerOfCurvature[0];
        rg.C.pos[1] = centerOfCurvature[1];
        rg.V.pos[0] = curvatureChordSecondPoint[0];
        rg.V.pos[1] = curvatureChordSecondPoint[1];
        rg.Y.pos[0] = projectionOfCenterOnTangent[0];
        rg.Y.pos[1] = projectionOfCenterOnTangent[1];
        //================================================
        // \\// curvature circle
        //================================================


        //================================================
        // //\\ decorations
        //================================================
        //Sets dynamic point A, this point is not angle reference:
        //line VC extended to twice its length from V
        if (amode.subessay !== 'corollary2' && amode.subessay !== 'corollary3') {
            nspaste(rg.A.pos, mat.pointAlongLine(2, rg.V.pos, rg.C.pos));
        }
        //for graph
        rg.SP.vector = mat.p1_to_p2(rg.S.pos, rg.P.pos,);
        rg.RL.vector = mat.p1_to_p2(rg.R.pos, rg.L.pos,);
        rg.PV.vector = mat.p1_to_p2(rg.P.pos, rg.V.pos,);

        //================================================
        // //\\ graph
        //================================================
        {
            const mask = stdMod.graph.shownPlots;
            //Plot neither force if the orbit is unsolvable, as its data is
            //then invalid and can cause errors.
            mask[0] = solvable && mask[0];
            mask[1] = solvable && sconf.TIME_IS_FREE_VARIABLE;
        }

        {
            //y max fits the plotted curves, but stays between Y_MAX_LOWEST
            //and Y_MAX_HIGHEST; graph y values are forces divided by MAF
            //y min is 0, or, where part of the orbit needs centrifugal
            //force, the actual force's lowest value, at least -Y_MAX_HIGHEST
            const Y_MAX_LOWEST = 0.5;
            const Y_MAX_HIGHEST = 10;
            const showsEstimated = stdMod.graph.shownPlots[1];
            const yPeak = Math.max(
                ssD.actualForceMaxCurrent,
                showsEstimated ? ssD.estimatedForceMaxCurrent : 0,
            ) / ssD.MAF;
            let graphArg = {
                xMin: 0,
                yMin: Math.max(-Y_MAX_HIGHEST, ssD.actualForceGraphYLowest),
                yMax: Math.min(Y_MAX_HIGHEST, Math.max(Y_MAX_LOWEST, yPeak)),
            };
            stdMod.keepGraphYRangeWhileUnsolvable(graphArg);
            stdMod.graph.drawsGraph(graphArg);
        }
        //------------------------------------------------
        // \\// graph
        //------------------------------------------------


        //------------------------------------------------
        // //\\ PZminus
        //------------------------------------------------
        var wwZ = mat.linearCombination(rg.P.pos, -0.6, uTangential);
        rg.Zminus.pos[0] = wwZ[0];
        rg.Zminus.pos[1] = wwZ[1];
        //------------------------------------------------
        // \\// PZminus
        // \\// decorations
        //================================================

        //------------------------------------------------
        // //\\ corollary 2,3
        //------------------------------------------------
        var curveP = mcurve.planeCurveDerivatives({
            pointOnCurve: q2xy,
            q: rg.P.q,
            posCenterOfForces: rg.Rcol2.pos,
        });
        var {
            curvatureChordSecondPoint,
        } = curveP;
        rg.Tcol2.pos[0] = curvatureChordSecondPoint[0];
        rg.Tcol2.pos[1] = curvatureChordSecondPoint[1];

        //------------------------------------------------------------
        // //\\ builds SG
        //------------------------------------------------------------
        var Gcol2 = mat.linesCross(
            [rg.Rcol2.pos[0]-rg.P.pos[0], rg.Rcol2.pos[1]-rg.P.pos[1]],  //direction-1
            rg.S.pos,  //start-1
            uTangential, //direction-2'
            rg.P.pos  //start-2'
        );
        rg.Gcol2.pos[0] = Gcol2[0];
        rg.Gcol2.pos[1] = Gcol2[1];
        //------------------------------------------------------------
        // \\// builds SG
        // \\// corollary 2,3
        //------------------------------------------------


        stdMod.markUnsolvablePoints();
        stdMod.hideShapesWhileUnsolvable([
            'Q',
            'APQ',
            'R',
            'QR',
            'QP',
            'SQ',
            'T',
            'QT',
        ]);
    }
})();
