(function () {
    var { $$, nsmethods, nssvg, mat, has,
        ssF, ssD, stdMod, sconf, fconf, rg, toreg, }
        = window.b$l.apptree({ stdModExportList: {
            model_upcreate,
            restoresStashedVisibility,
        }, });
    //Q's drag priority when it can split from P, as set when the model
    //starts
    let qSplitPriority = null;
    //the graph's y range when the orbit was last solvable
    let lastSolvableGraphYRange = null;
    return;


    ///****************************************************
    /// model scenario
    /// is required; to skip define as ()=>{};
    ///****************************************************
    function model_upcreate() {
        const solvable = ssD.solvable;
        //while the orbit can't be solved, P stays where it was, which can
        //be right on top of S; S then takes priority over P (10), so it
        //can still be dragged away
        if (solvable) {
            delete rg.S.dragPriority;
        } else {
            rg.S.dragPriority = 20;
        }
        //qIndexToOrbit is meta data for all points on orbit, qix is index of P
        const Porb = ssD.qIndexToOrbit[rg.P.qix];
        if (Porb) {
            var {
                centerOfCurvature, radiusOfCurvature, curvatureChordSecondPoint, projectionOfCenterOnTangent,
                uTangential,
                posBody, //rg.P.pos
            } = Porb;
            rg.P.q = Porb.q;
            rg.P.pos = posBody;
            const Rc = radiusOfCurvature;

            if (solvable) {
                const rrplus = Porb.rrplus; // Q
                const rrminus = rg.rrminus.pos = Porb.rrminus; // Q', a time Dt before P
                rg.Q.q = Porb.plusQ;
                rg.Q.q_minus = Porb.minusQ;
                rg.Q.pos[0] = rrplus[0];
                rg.Q.pos[1] = rrplus[1];
                setsQDragPriority();

                const chord = rg.chord = [rrplus[0] - rrminus[0], rrplus[1] - rrminus[1],];
                rg.chord2 = chord[0]*chord[0]+chord[1]*chord[1];

                let Mx = (rrplus[0] + rrminus[0]) / 2;
                let My = (rrplus[1] + rrminus[1]) / 2;
                rg.sagitta.pos = [Mx, My]; //M, the midpoint of QQ'

                ///R and T only used in corollaries
                //R = parallel-projection of Q to tangent
                var RR = mat.linesCross(
                    uTangential, rg.P.pos, //direction, start
                    [rg.P.pos[0]-rg.S.pos[0], rg.P.pos[1]-rg.S.pos[1]], rg.Q.pos, //direction, start
                );
                rg.R.pos[0] = RR[0];
                rg.R.pos[1] = RR[1];
                //T = perp. from Q to radius-vector
                const TT = mat.dropPerpendicular(rg.Q.pos, rg.S.pos, rg.P.pos)
                rg.T.pos[0] = TT[0];
                rg.T.pos[1] = TT[1];
            } else {
                console.log('unsolvable');
            }

            //================================================
            // //\\ curvature circle
            //================================================
            //where the curve is straight at P, C and V are effectively at
            //infinity: they keep their last positions, and they, the lines
            //to them and the curvature circle are hidden; coordinates that
            //large would be written in exponent form, which SVG rejects
            const isStraight = stdMod.isStraightAt(Porb);
            if (!isStraight) {
                rg.C.pos[0] = centerOfCurvature[0];
                rg.C.pos[1] = centerOfCurvature[1];
                rg.V.pos[0] = curvatureChordSecondPoint[0];
                rg.V.pos[1] = curvatureChordSecondPoint[1];
            }
            rg.C.undisplay = isStraight;
            rg.V.undisplay = isStraight;
            rg.PC.undisplay = isStraight;
            rg.PV.undisplay = isStraight;
            rg.Y.pos[0] = projectionOfCenterOnTangent[0];
            rg.Y.pos[1] = projectionOfCenterOnTangent[1];
            {
                //todo nearly bug: why create svg and set cls every time?
                const CCName = 'curvatureCircle';
                var rgCC = toreg(CCName)();
                if (!isStraight) {
                    const RCmedpos = ssF.mod2inn(centerOfCurvature,);
                    const RRmedpos = sconf.mod2inn_scale * Rc;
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
                }
                if (rgCC.svgel) {
                    rgCC.svgel.style.display =
                        rgCC.undisplay || isStraight ? 'none' : 'block';
                }
            }
            //================================================
            // \\// curvature circle
            //================================================
        }


        //================================================
        // //\\ decorations
        // //\\ graph
        //------------------------------------------------

        {
            //x starts at 0, as in prop 7
            let graphArg = { xMin: 0, }

            //y max is twice the actual force's highest value away from the
            //orbit's ends, at least 2 and at most 10000; graph y values
            //are forces divided by MAF;
            //it follows only the actual force, which depends on S and the
            //curve but not on Q, so the axis stays still while Q is
            //dragged; the estimated force can spike where S, P and Q line
            //up, and those spikes run off the top of the graph
            //y min is 0, or, where part of the curve needs centrifugal
            //force, the actual force's lowest value away from the ends, at
            //least -10000
            const Y_HEADROOM = 2;
            const Y_MAX_HIGHEST = 10000;
            graphArg.yMax = Math.min(
                Y_MAX_HIGHEST,
                Y_HEADROOM * Math.max(1, ssD.actualForceGraphYHighest),
            );
            graphArg.yMin = Math.max(
                -Y_MAX_HIGHEST,
                ssD.actualForceGraphYLowest,
            );

            //neither force is plotted if the orbit is unsolvable, as its
            //data is then invalid, and the y axis keeps its range from
            //when the orbit was last solvable
            const mask = stdMod.graph.graphArrayMask;
            mask[0] = solvable && mask[0];
            mask[1] = solvable && mask[1];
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
        // //\\ PZ
        //------------------------------------------------
        var wwZ = mat.pointAlongLine(
            -0.6,     //q
            rg.P.pos, //A
            rg.Y.pos, //B
        );
        rg.Z.pos[0] = wwZ[0];
        rg.Z.pos[1] = wwZ[1];
        //------------------------------------------------
        // \\// PZ
        // \\// decorations
        //================================================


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
                rg.errorMessageLine2.caption = ssD.nonSolvablePointCaption2;
                rg.errorMessageLine2.undisplay = !ssD.nonSolvablePointCaption2;
                nsp.undisplay = false;
                nsl.undisplay = false;
            } else {
                nsp.undisplay = true;
                nsl.undisplay = true;
                rg.errorMessage.undisplay = true;
                rg.errorMessageLine2.undisplay = true;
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
            restoresStashedVisibility();
        } else if (!ssD.stashedVisibility) {
            ////===========================================
            ////this block hides shapes when orbit splits
            ////===========================================
            ////visibility has been not yet stashed;
            ////therefore, doing stashing now,
            ssD.stashedVisibility = {
                'Q,rrminus': rg['Q,rrminus'].undisplay,
                'P,sagitta': rg['P,sagitta'].undisplay,
                'Q': rg.Q.undisplay,
                'APQ': rg.APQ.undisplay,
                'Q.hideD8Dpoint': rg.Q.hideD8Dpoint,
                'R': rg.R.undisplay,
                'QR': rg.QR.undisplay,
                'QP': rg.QP.undisplay,
                'SQ': rg.SQ.undisplay,
                'T': rg.T.undisplay,
                'QT': rg.QT.undisplay,
                'rrminus': rg.rrminus.undisplay,
                'timearc': rg.timearc.undisplay,
                'sagitta': rg.sagitta.undisplay,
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

    ///restores visibility which has been stashed
    ///when curve became non-Kepler
    function restoresStashedVisibility() {
        const sv = ssD.stashedVisibility;
        if (!sv) return;
        Object.keys(sv).forEach(okey => {
            const val = sv[okey];
            switch (okey) {
                case 'Q.hideD8Dpoint': rg.Q.hideD8Dpoint = val;
                break;
                default: rg[okey].undisplay = val;
            }
        });
        ssD.stashedVisibility = null;
    }

    ///At Dt 0, Q is on top of P, and Q takes the click, so dragging
    ///splits it off. Q can't always move clear of P's click area: Q' is
    ///Dt before P and Q is Dt after it, so with P at or near either end
    ///of the orbit, Dt has almost no room. Neither point could then be
    ///dragged, so P takes the click instead, and once it's off the end,
    ///Q can split from it again.
    function setsQDragPriority() {
        if (qSplitPriority === null) {
            qSplitPriority = rg.Q.dragPriority;
        }
        const orbit = ssD.qIndexToOrbit;
        const timeP = orbit[rg.P.qix].timeAtQ;
        const DtMax = Math.min(
            timeP - orbit[0].timeAtQ,
            orbit[orbit.length - 1].timeAtQ - timeP,
            sconf.DT_SLIDER_MAX,
        );
        const qFar = stdMod.convertTimeTo_q(timeP + DtMax);
        let qCanClearP = false;
        if (qFar !== null) {
            //the click area is a square, DRAGGER_TOLERANCE from the point
            //in media units, as the drag code measures it
            const pMed = ssF.mod2inn(rg.P.pos);
            const qMed = ssF.mod2inn(stdMod.q2xy(qFar));
            qCanClearP = fconf.DRAGGER_TOLERANCE < Math.max(
                Math.abs(qMed[0] - pMed[0]), Math.abs(qMed[1] - pMed[1]));
        }
        rg.Q.dragPriority = qCanClearP ?
            qSplitPriority : rg.P.dragPriority - 1;
    }
})();
