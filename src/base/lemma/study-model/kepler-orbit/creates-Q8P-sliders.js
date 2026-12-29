///adds Q and P sliders for
///for dq and body in
///models in propopositions 6-17 in Principia
(function () {
    var { sn, fconf, ssD, stdMod, sconf, rg, } = window.b$l.apptree({
        stdModExportList: {
            creates_Q8P_sliders,
            creates_A_slider,
            creates__gets_orbit_closest_point,
        }, });
    const qIndexToOrbit = sn('qIndexToOrbit', ssD, []);
    return;


    function creates_Q8P_sliders() {
        /// point P slider
        rg.P.acceptPos = newPos => {
            //Ensure solvable and qix exist to help prevent P6 errors when orbits
            //are disconnected
            if (ssD.solvable) {
                const qix = stdMod.gets_orbit_closest_point(newPos, !!'forP');
                if (qix != null) {
                    rg.P.qix = qix;
                    stdMod.model8media_upcreate();
                }
            }
        }

        /// point Q slider
        rg.Q.acceptPos = newPos => {
            const Pqix = rg.P.qix;
            const Qqix = findPlaceOnOrbit(newPos);
            if (sconf.TIME_IS_FREE_VARIABLE) {
                const timeQ = orbitValueAt(Qqix, 'timeAtQ');
                const timeP = qIndexToOrbit[Pqix].timeAtQ;
                let Dt = timeQ - timeP;
                if (sconf.CURVE_REVOLVES) {
                    //For models that "revolve" (eg. circular orbit), "wrap" Dt
                    //around if needed.

                    //If the angle between Q and P is calculated and used
                    //directly, sometimes round-off error can lead to issues.
                    //For example where Dt jumps back and fourth many times
                    //between the minimum and the maximum value.  Therefore use
                    //an angular increment instead (refer to "angleIncrement"
                    //calculation for more).

                    const incrementQ = orbitValueAt(Qqix, 'angleIncrement');
                    const incrementP = qIndexToOrbit[Pqix].angleIncrement;
                    const incrementsBtwQandP = incrementQ - incrementP;

                    //If the angle between Q and P is within half the number of
                    //increments (180 degrees), no wrapping occurs, which means
                    //no adjustments are needed.  Otherwise add or remove the
                    //timeRange to "wrap" the time around.  This is a similar
                    //idea to how angles wrap eg.
                    // 181 is the "same" as,  181 - 360 = -179 degrees
                    //-181 is the "same" as, -181 + 360 =  179 degrees
                    if (incrementsBtwQandP < -ssD.ANGLE_INCREMENTS / 2) {
                        Dt += ssD.timeRange;
                    } else if (incrementsBtwQandP > ssD.ANGLE_INCREMENTS / 2) {
                        Dt -= ssD.timeRange;
                    }
                }
                if (!sconf.CURVE_REVOLVES && rg.rrminus) {
                    //Q' is a time Dt before P, so Dt stops where Q' reaches
                    //the start of the orbit
                    Dt = Math.min(Dt, timeP - qIndexToOrbit[0].timeAtQ);
                }

                //Clamp as needed
                ssD.Dt = Math.max(Math.min(Dt, sconf.DT_SLIDER_MAX), 0);
                //the Dt the reader chose, which the orbit returns to when
                //it has room again after being too short for it
                ssD.DtChosen = ssD.Dt;
            } else {
                const qQ = orbitValueAt(Qqix, 'q');
                const qP = qIndexToOrbit[Pqix].q;
                let Dq = qQ - qP;
                if (sconf.CURVE_REVOLVES) {
                    //todo
                    console.error(
                        `At the time of writing this no models "revolve" ` +
                        `when q is the free variable, therefore this code ` +
                        `needs to be updated if that changes.  It will ` +
                        `likely need to be setup similar to the code when ` +
                        `time is the free variable, by wrapping Dq around ` +
                        `when needed.`
                    );
                }

                //Clamp as needed
                ssD.Dq = Math.max(Math.min(Dq, sconf.DQ_SLIDER_MAX), 0);
            }
            //:Dt or Dq changed
            stdMod.builds_force_plusQ_minusQ_and_related();
            stdMod.builds_orbit_data_graph();
            stdMod.model8media_upcreate();
            return; //avoids repetition
        }
        if (rg.Qemphasis) {
            rg.Qemphasis.acceptPos = rg.Q.acceptPos;
        }
    }

    //Returns the place on the orbit closest to pos, as a fractional index: 7.5
    //is halfway between points 7 and 8. The orbit is straight between points.
    function findPlaceOnOrbit(pos) {
        let closestDistance2 = Infinity;
        let place = 0;
        for (let qix = 1; qix < qIndexToOrbit.length; qix++) {
            const start = qIndexToOrbit[qix-1].posBody;
            const end = qIndexToOrbit[qix].posBody;
            const dx = end[0] - start[0];
            const dy = end[1] - start[1];
            const x = pos[0] - start[0];
            const y = pos[1] - start[1];
            const alongSegment = (x*dx + y*dy) / (dx*dx + dy*dy);
            const fraction = Math.max(0, Math.min(1, alongSegment));
            const distance2 = (x - fraction*dx)**2 + (y - fraction*dy)**2;
            if (distance2 < closestDistance2) {
                closestDistance2 = distance2;
                place = qix-1 + fraction;
            }
        }
        return place;
    }

    //Returns the orbit points' property at a fractional index
    function orbitValueAt(place, property) {
        const start = Math.floor(place);
        const value = qIndexToOrbit[start][property];
        if (place === start) return value;
        const nextValue = qIndexToOrbit[start+1][property];
        return value + (place - start) * (nextValue - value);
    }

    //=====================================================================
    // //\\ point A slider used in P10, P11
    //=====================================================================
    function creates_A_slider() {
        let stashedPos = null;
        let sp = rg.A.pos;
        rg.A.processOwnDownEvent = () => {
            stashedPos = [sp[0], sp[1]];
        };

        rg.A.processOwnUpEvent = () => {
            sp[0] = stashedPos[0];
            sp[1] = stashedPos[1];
        };
        rg.A.acceptPos = newPos => {
            const eccentricityMax = sconf.eccentricityMax;

            // lock Y
            newPos = [newPos[0], stashedPos[1]];

            // enforce ellipse equation: solve for a given x,y
            let x = newPos[0];
            if (x < 0) { // don't drag A on the far left
                return;
            }
            let y = newPos[1];
            let b = sconf.ellipseB;

            // compute semi-major axis a from ellipse equation
            let a = Math.sqrt(x*x / (1 - (y*y)/(b*b)));

            // allow ellipse to be circle, rather than abort at last ellipse
            a = Math.max(a, b);

            //TEMP
            //Constrain a if needed, to ensure eccentricity isn't above the max
            if (eccentricityMax != null) {//} && fconf.sappId !== 'b1sec3prop11') {
                const lambdaMax = Math.sqrt(Math.abs(1 - eccentricityMax**2));
                const aMax = b / lambdaMax;
                a = Math.min(a, aMax);
            }

            sconf.ellipseA = a;
            sconf.ellipseFocus = Math.sqrt(a*a - b*b);
            sconf.eccentricity = sconf.ellipseFocus / a;
            if (sconf.ellipseFocus <= 0) sconf.ellipseFocus = 0.00001; // to avoid cuckoo graph
            rg.A.pos[0] = x;
            rg.A.pos[1] = y;
            if (rg.H && rg.S) {
                rg.S.pos[0] = -sconf.ellipseFocus;
                rg.H.pos[0] = sconf.ellipseFocus;
            }

            stdMod.rebuilds_orbit(); // draws ellipse
            stdMod.model8media_upcreate(); // repositions points
        };
    };
    //=====================================================================
    // \\// point A slider
    //=====================================================================

   function creates__gets_orbit_closest_point() {
       stdMod.gets_orbit_closest_point = gets_orbit_closest_point;
       return;

       function gets_orbit_closest_point(
            r, //distance to this point
            forP //optional, using only points where P can be
        ) {
            //Search every point in the array to ensure point P dragging isn't
            //choppy (previously only some points were checked).  Note this
            //runs in a fraction of a millisecond even with a large number of
            //points.

            let min = null;
            let qix_min = null;

            //Always use qIndexToOrbit, rather than optionally use graphArray.
            //Sometimes graphArray skips qix values (eg. 0, 5, 10 etc.) and
            //therefore limits what points can be output.
            const qS = forP ? ssD.qix_P_start : 0;
            const qE = forP ? ssD.qix_P_end+1 : qIndexToOrbit.length;
            for (let qix = qS; qix < qE; qix++) {
                const point = qIndexToOrbit[qix];
                if (!point) continue;
                const pos = point.posBody;
                const x = r[0]-pos[0];
                const y = r[1]-pos[1];
                const d2 = x*x + y*y;
                if (qix_min === null || min > d2) {
                    min = d2;
                    qix_min = qix;
                }
            }
            return qix_min;
        }
   }
})();
