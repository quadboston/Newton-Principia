(function () {
    var { $$, nsmethods, nssvg, mat, has, ssF, ssF, ssD, stdMod, amode, sconf,
        rg, toreg, mcurve, } = window.b$l.apptree({ stdModExportList: {
            model_upcreate, }, });
    //the graph's y range when the orbit was last solvable
    let lastSolvableGraphYRange = null;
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
            centerOfCurvature, radiusOfCurvature, curvatureChordSecondPoint, projectionOfCenterOnTangent,
            uTangential,
            posBody,
        } = Porb;
        rg.P.q = Porb.q;
        rg.P.pos[0] = posBody[0];
        rg.P.pos[1] = posBody[1];
        const rr0 = rg.P.pos;
        const posCenterOfForces = rg.S.pos;
        const Rc = radiusOfCurvature;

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

        {
            const RCmedpos = ssF.mod2inn(centerOfCurvature,);
            const RRmedpos = sconf.mod2inn_scale * Rc;

            //todo nearly bug: why create svg and set cls every time?
            const CCName = 'curvatureCircle';
            var rgCC = toreg(CCName)();
            rgCC.svgel = nssvg.u({
                svgel: rgCC.svgel,
                parent: stdMod.mmedia,
                type: 'circle',
                stroke: rg.C.pcolor,
                fill: 'transparent',
                'stroke-width': '1',
                cx: RCmedpos[0],
                cy: RCmedpos[1],
                r: RRmedpos,
            });
            $$.$(rgCC.svgel).addClass(
                'tp-' + nsmethods.toCssIdentifier(CCName) +
                ' tostroke'
            );
            rgCC.svgel.style.display =
                rgCC.undisplay ? 'none' : 'block';
        }
        //================================================
        // \\// curvature circle
        //================================================


        //================================================
        // //\\ decorations
        //================================================
        //Sets dynamic point A, this point is not angle reference,
        //Assigns: "A=scale,C,D,S"
        if (amode.subessay !== 'corollary2' && amode.subessay !== 'corollary3') {
            ssF.dropLine('A=2,V,C');
        }
        //for graph
        rg.SP.vector = mat.p1_to_p2(rg.S.pos, rg.P.pos,);
        rg.RL.vector = mat.p1_to_p2(rg.R.pos, rg.L.pos,);
        rg.PV.vector = mat.p1_to_p2(rg.P.pos, rg.V.pos,);

        //================================================
        // //\\ graph
        //================================================
        {
            const mask = stdMod.graph.graphArrayMask;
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
            const showsEstimated = stdMod.graph.graphArrayMask[1];
            const yPeak = Math.max(
                ssD.actualForceMaxCurrent,
                showsEstimated ? ssD.estimatedForceMaxCurrent : 0,
            ) / ssD.MAF;
            let graphArg = {
                xMin: 0,
                yMin: Math.max(-Y_MAX_HIGHEST, ssD.actualForceGraphYLowest),
                yMax: Math.min(Y_MAX_HIGHEST, Math.max(Y_MAX_LOWEST, yPeak)),
                //drawDecimalY : true,
                //drawDecimalX : false,
                //printAxisXDigits : false,
                //printAxisYDigits : true,
            };
            //nothing is plotted while the orbit is unsolvable, so the y
            //axis keeps its range from when the orbit was last solvable
            if (solvable) {
                lastSolvableGraphYRange =
                    { yMin: graphArg.yMin, yMax: graphArg.yMax };
            } else if (lastSolvableGraphYRange) {
                Object.assign(graphArg, lastSolvableGraphYRange);
            }
            stdMod.graph.drawsGraph(graphArg);
        }
        //------------------------------------------------
        // \\// graph
        //------------------------------------------------


        //------------------------------------------------
        // //\\ PZminus
        //------------------------------------------------
        var wwZ = mat.pointAlongLine(
            -0.6,
            rg.P.pos,
            null,
            null,
            uTangential,
        );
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


        //================================================
        // //\\ hides/shows split points
        //================================================
        {
            let pp = sconf.originalPoints.foldPoints;
            let foldps = ssD.foldPoints;
            let flen = foldps.length;
            let pastlen = ssD.pastFoldPoints;
            //c cc( 'folds='+flen + ' pains='+pp.length + ' past='+pastlen );
            if (has(ssD, 'pastFoldPoints')) {
                //todm for( let i=foldps.length; i<flen; i++ ) {
                for (let i = 0; i < pastlen; i++) {
                    pp[i].rgX.undisplay = true;
                }
            }
            ////otherwise, cannot display all separation points;
            ////therfore, displays nothing,
            if (foldps.length <= pp.length) {
                 for (let i = 0; i < flen; i++) {
                    let fp = foldps[i];
                    let rgX = pp[i].rgX;
                    rgX.pos = fp;
                    rgX.undisplay = false;
                };
                ssD.pastFoldPoints = flen;
            }
        }
        {
            ///single fold point decorations
            let nsp = rg.nonSolvablePoint;
            let nsl = rg['S,nonSolvablePoint'];
            let len = ssD.foldPoints.length;
            if (len) {
                ////displays last fold point
                nsp.pos[0] = ssD.foldPoints[len-1][0];
                nsp.pos[1] = ssD.foldPoints[len-1][1];
                rg.errorMessage.caption = ssD.nonSolvablePointCaption;
                rg.errorMessage.undisplay = false;
                nsp.undisplay = false;
                nsl.undisplay = false;
            } else {
                nsp.undisplay = true;
                nsl.undisplay = true;
                rg.errorMessage.undisplay = true;
            }
        }
        //================================================
        // \\// hides/shows split points
        //================================================

        //================================================
        // //\\ hides/shows non-existing elements
        //      for non-Kepler curve
        //================================================
        if (solvable) {
            if (ssD.stashedVisibility) {
                ////restores visibility which has been stashed
                ////when curve became non-Kepler
                let sv = ssD.stashedVisibility;
                Object.keys(ssD.stashedVisibility).forEach(okey => {
                    let val = sv[okey];
                    switch (okey) {
                        case 'Q.hideD8Dpoint': rg.Q.hideD8Dpoint = val;
                        break;
                        default: rg[okey].undisplay = val;
                    }
                });
                ssD.stashedVisibility = null;
            }
        } else if (!ssD.stashedVisibility) {
            ////===========================================
            ////this block hides shapes when orbit splits
            ////===========================================
            ////visibility has been not yet stashed;
            ////therefore, doing stashing now,
            ssD.stashedVisibility = {
                'Q': rg.Q.undisplay,
                'APQ': rg.APQ.undisplay,
                'Q.hideD8Dpoint': rg.Q.hideD8Dpoint,
                'R': rg.R.undisplay,
                'QR': rg.QR.undisplay,
                'QP': rg.QP.undisplay,
                'SQ': rg.SQ.undisplay,
                'T': rg.T.undisplay,
                'QT': rg.QT.undisplay,
                'curvatureCircle': rg.curvatureCircle.undisplay,
            };
            ///heres is an actual code which hides shapes
            Object.keys(ssD.stashedVisibility).forEach(okey => {
                switch (okey) {
                    case 'Q.hideD8Dpoint': rg.Q.hideD8Dpoint = true;
                    break;
                    default: rg[okey].undisplay = true;
                }
            });
        }
        //================================================
        // \\// hides/shows non-existing elements
        //      for non-Kepler curve
        //================================================
    }
})();
