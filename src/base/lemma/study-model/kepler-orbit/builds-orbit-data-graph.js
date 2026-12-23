(function () {
    var { sn, rg, stdMod, sconf, ssD, }
        = window.b$l.apptree({ stdModExportList: {
            builds_orbit_data_graph,
            qIndexFromPointPToGraphIndex,
            graphXOfPointP,
        },
    });
    const graphArray = sn('graphArray', stdMod, []);
    const qIndexToOrbit = sn('qIndexToOrbit', ssD, []);
    //the share of an orbit's points, at each of its ends, that the actual
    //force's y range leaves out
    const AXIS_SKIPS_ORBIT_END_SHARE = 0.03;
    return;


    function qIndexFromPointPToGraphIndex() {
        const qix = rg.P.qix;
        const gix = qIndexToOrbit[qix]?.gix;
        return gix;
    }


    ///P's own x on the graph; the graph's columns sample only some orbit
    ///points, so the column at or before P can be several points away
    function graphXOfPointP() {
        const bP = qIndexToOrbit[rg.P.qix];
        return bP ? graphX(bP) : undefined;
    }


    function builds_orbit_data_graph(setMaxGraphValues = false) {
        if (!stdMod.graph) {
            // graph not needed for this model, so skip
            return;
        }
        const Q_STEPS = sconf.Q_STEPS;
        const DATA_GRAPH_STEPS = sconf.DATA_GRAPH_STEPS;
        const IS_ESTIMATED_SCALED_BY_ACTUAL_FORCE_MAX =
            sconf.IS_ESTIMATED_SCALED_BY_ACTUAL_FORCE_MAX;
        const dataPeriod = Math.max(1, Math.floor(Q_STEPS/DATA_GRAPH_STEPS));
        stdMod.graph.graphArray = graphArray;
        graphArray.length = 0;
        ///prepares averages and placeholder for data graphs
        //The graph covers the whole orbit, and shows the estimated force
        //only where P can be for the current Dq or Dt
        const pStart = ssD.qix_P_start;
        const pEnd = ssD.qix_P_end;
        const poles = findsEstimatedForcePoles(pStart, pEnd);
        let actualForceMax = 0;
        let estimatedForceMax = 0;
        let estimatedForceLargestMax = 0;
        let xMinGraphAxis = Infinity;
        let xMaxGraphAxis = 0;
        if (setMaxGraphValues) {
            ssD.MAF = 0;
            ssD.MEF = 0;
            ssD.xMaxFixedGraphAxis = 0;
        }
        for (let qix = 0; qix <= Q_STEPS; qix++) {
            const bP = qIndexToOrbit[qix];
            const actualForce = bP.actualForce;
            const hasEstimate = qix >= pStart && qix <= pEnd;
            const estimatedForce = hasEstimate ? bP.estimatedForce : null;
            const estimatedForceLargest = bP.estimatedForceLargest;

            if (!(qix%dataPeriod) || qix === Q_STEPS ||
                qix === pStart || qix === pEnd) {
                actualForceMax = Math.max(Math.abs(actualForce), actualForceMax);
                estimatedForceMax = Math.max(Math.abs(estimatedForce), estimatedForceMax);
                estimatedForceLargestMax = Math.max(
                    Math.abs(estimatedForceLargest), estimatedForceLargestMax);
                if (setMaxGraphValues) {
                    ssD.MAF = Math.max(Math.abs(actualForce), ssD.MAF);
                    const forceE = bP.estimatedForceLargest;
                    ssD.MEF = Math.max(Math.abs(forceE), ssD.MEF);
                    //TEMP
                    ssD.estimatedForceMaxStoredTemp = estimatedForceMax;
                }

                let graphColumn = {
                    qix,
                    rr: bP.rr,
                    x: graphX(bP),
                };
                graphArray.push(graphColumn);

                const x = graphColumn.x;
                xMinGraphAxis = Math.min(x, xMinGraphAxis);
                xMaxGraphAxis = Math.max(x, xMaxGraphAxis);
            }
            bP.gix = Math.max(0, graphArray.length-1);

            //a pole column sits where the estimated force is infinite,
            //between this orbit point and the next; it belongs to no
            //orbit point, so no bP.gix refers to it
            if (poles.has(qix)) {
                const x = graphX(bP);
                const xNext = graphX(qIndexToOrbit[qix+1]);
                graphArray.push({
                    qix,
                    pole: true,
                    x: x + poles.get(qix) * (xNext - x),
                });
            }
        }
        if (setMaxGraphValues) {
            ssD.xMinFixedGraphAxis = xMinGraphAxis;
            ssD.xMaxFixedGraphAxis = xMaxGraphAxis;
        }
        ssD.xMaxCurrentGraphAxis = xMaxGraphAxis;

        //Sometimes solvable is true at this point but just barely.  When this
        //is the case it's possible P's range can still be empty, meaning no
        //valid position for point P exists.
        if (ssD.solvable && pStart > pEnd)
            ssD.solvable = false;

        //------------------------------------------
        // //\\ resets graphArray
        //------------------------------------------
        const estimatedForceScale = (IS_ESTIMATED_SCALED_BY_ACTUAL_FORCE_MAX ?
            actualForceMax : estimatedForceMax);
        //y = 1 on the graph stands for this fraction of a plot's scale
        //(MAF, actualForceMax or estimatedForceScale)
        const yUnit = sconf.GRAPH_Y_UNIT || 1;

        //lowest and highest actual-force y, which set the y-axis; the lowest
        //is 0 when there's no centrifugal force, and negative when there is
        let actualYLowest = 0;
        let actualYHighest = -Infinity;
        //on an orbit with ends, the points near each end don't count toward
        //them: an end handle dragged up to its neighbour makes a cusp at
        //that end, where the force grows without limit, and the axis would
        //scale to that, leaving the rest of the curve flat; those points
        //are still plotted and run off the graph like the estimate's spikes
        const axisSkipsPoints = sconf.CURVE_REVOLVES ?
            0 : Math.round(AXIS_SKIPS_ORBIT_END_SHARE * Q_STEPS);

        var arrLen = graphArray.length;
        for (var gix = 0; gix < arrLen; gix++) {
            const ga = graphArray[gix];
            if (ga.pole) {
                //Infinity tells the graph to draw a vertical asymptote;
                //the actual force has no value here; the estimate is
                //centripetal at a pole unless the orbit winds a full turn
                //around S between P and Q
                ga.y = [null, Infinity];
                continue;
            }
            const qix = ga.qix;
            const bP = qIndexToOrbit[qix];
            bP.gix = gix;

            //todo Once all the graphs are adjusted update the following
            let actualForce = bP.actualForce;
            const hasEstimate = qix >= pStart && qix <= pEnd;
            let estimatedForce = bP.estimatedForce;
            if (ssD.MAF) {
                //For graphs that have been adjusted
                actualForce /= ssD.MAF;
                estimatedForce /= ssD.MAF;
            } else {
                //For graphs that have not been adjusted yet, to ensure they
                //stay the same and don't get broken.
                actualForce /= actualForceMax;
                estimatedForce /= estimatedForceScale;
            }

            ga.y = [
                actualForce / yUnit,
                hasEstimate ? estimatedForce / yUnit : null,
            ];
            if (qix >= axisSkipsPoints && qix <= Q_STEPS - axisSkipsPoints) {
                actualYLowest = Math.min(actualYLowest, ga.y[0]);
                actualYHighest = Math.max(actualYHighest, ga.y[0]);
            }
        }
        //props 6 and 7, whose orbits can need centrifugal force, set the
        //graph's y min from this, so the y axis goes below 0 only when part
        //of the orbit needs it
        ssD.actualForceGraphYLowest = actualYLowest;
        //prop 6 sets the graph's y max from this; unlike
        //actualForceMaxCurrent, a centrifugal force doesn't raise it
        ssD.actualForceGraphYHighest = actualYHighest;
        //todo The following variables should probably be renamed, as well as
        //other similar ones related to the graph.  There are starting to be so
        //many that store data eg. on page load, when the orbit is adjusted for
        //the highest forces etc.  One possibility could be to store them in an
        //object similar to what's shown below, however likely with further
        //adjustments.
        //ssD.maxGraphValues.initial.estimatedForceMax (for when the page loads)
        //ssD.maxGraphValues.current.estimatedForceMax (for current values)
        ssD.estimatedForceLargestMaxCurrent = estimatedForceLargestMax;
        ssD.estimatedForceMaxCurrent = estimatedForceMax;

        //TEMP
        ssD.actualForceMaxCurrent = actualForceMax;

        ///this is a common graph lines, but this mask can be
        ///overriden in model_upcreate()
        stdMod.graph.graphArrayMask = [
            'force',
            'estimatedForce',
        ];
        //------------------------------------------
        // \\// resets graphArray
        //------------------------------------------
    }


    function graphX(bP) {
        return bP.r.abs;
    }


    ///Finds where the estimated force QR/(SP*QT)^2 is infinite: where S
    ///lies on line PQ, triangle SPQ has no area, so QT is 0.  As P moves
    ///along the orbit, S changes sides of line PQ there.  Returns a Map
    ///from the orbit index just before each such place to how far it is
    ///towards the next index, from 0 to 1.
    function findsEstimatedForcePoles(pStart, pEnd) {
        const poles = new Map();
        //the plotted estimated force is the actual force then
        if (stdMod.substitutesActualForce({ Dt: ssD.Dt, Dq: ssD.Dq })) {
            return poles;
        }
        let sidePrevious = null;
        for (let qix = pStart; qix <= pEnd; qix++) {
            const bP = qIndexToOrbit[qix];
            let side = null;
            if (bP.estimatedForce !== null) {
                const P = bP.posBody;
                const Q = stdMod.q2xy(bP.plusQ);
                const S = bP.posCenterOfForces;
                //cross product: its sign tells which side of line PQ S is on
                side = (Q[0]-P[0]) * (S[1]-P[1]) - (Q[1]-P[1]) * (S[0]-P[0]);
            }
            if (sidePrevious !== null && side !== null) {
                if (sidePrevious === 0) {
                    poles.set(qix-1, 0);
                } else if (sidePrevious * side < 0) {
                    poles.set(qix-1, sidePrevious / (sidePrevious - side));
                }
            }
            sidePrevious = side;
        }
        return poles;
    }
})();
