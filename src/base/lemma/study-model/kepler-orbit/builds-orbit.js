(function () {
    var { mat, sn, has, mcurve, stdMod, rg, sconf, ssD, sData, }
        = window.b$l.apptree({ stdModExportList: { buildsOrbit, }, });
    var NON_SOLVABLE_THRESHOLD = 0.05;
    //on a straight stretch, the speed is constant whatever the angle to S,
    //so the stretch is unsolvable only with S on its line: within this
    //distance, in model units; S's dot covers it up to about 35x zoom,
    //though at normal zoom it's a fifth of a pixel, so dragging S across
    //the line only sometimes lands within it
    const S_ON_STRAIGHT_PATH_DISTANCE = 0.0002;
    //on a path that's straight throughout, no force acts, so the body
    //keeps one speed wherever S is; this one sweeps area about the Line
    //preset's S in prop 6, 0.45 from the line, at the rate the curves
    //have, h = 1/√2, so that preset's times are comparable with theirs
    const STRAIGHT_PATH_SPEED = Math.SQRT1_2 / 0.45;

    //A large arbitrary value.  It should ensure smooth behavior (not too small
    //eg. 10 would mean each increment is 36 degrees), and round-off error isn't
    //an issue (not way too large).
    ssD.ANGLE_INCREMENTS = 360000;

    const graphArray = sn('graphArray', stdMod, []);
    const qIndexToOrbit = sn('qIndexToOrbit', ssD, []);
    const orbitXYToDraw = sn('orbitXYToDraw', ssD, []);
    return;


    function buildsOrbit() {
        graphArray.length = 0;
        qIndexToOrbit.length = 0;

        const orbit_q_start = sconf.orbit_q_start;
        const q2xy = stdMod.q2xy;
        const Q_STEPS = sconf.Q_STEPS;
        const orbitXYToDraw_LIMIT = Math.min(1000, Q_STEPS);
        const delta_q_between_steps = sconf.delta_q_between_steps;
        let h0 = 0; //at start of the path

        var solvable = true;
        var foldPoints = [];
        ssD.nonSolvablePointCaption = "The orbit's tangent cannot pass through center of force";
        //a second line, for a message too long for one; '' for none
        ssD.nonSolvablePointCaption2 = '';

        //there are no prebuilt orbit points, they are built and
        //embedded into svg in other place,
        ///they are recalculated here
        ///with other step here for derivative params,
        for (var qix = 0; qix <= Q_STEPS; qix++) {
            var bP = qIndexToOrbit[qix] = mcurve.planeCurveDerivatives({
                pointAt: q2xy,
                q: orbit_q_start + qix * delta_q_between_steps,
                posCenterOfForces: rg.S.pos,
            });
            bP.qix = qix;
            var {
                posBody,
                ds_dq, //|d𝗿/dq|
                hPerSpeed,
                sinOmega, //for Kepler's motion, f = 1/R vₜ² / sin(w)
            } = bP;

            if (sconf.CURVE_REVOLVES)
                bP.angleIncrement = calculateAngleIncrement(posBody, qix);

            // Kepler's motion: rvₜcos(w) = M
            // f = M²/(Rr²cos³(w))
            sinAbs = Math.abs(sinOmega);
            const isStraight = stdMod.isStraightAt(bP);
            //hPerSpeed is S's signed distance from the tangent line; where
            //its sign differs from the previous point's, S has crossed the
            //tangent between the two, which a tight bend, such as a hook
            //at an end of the curve, can do with neither point's tangent
            //close enough to S for the checks on each point alone
            const crossesTangent = qix > 0 &&
                Math.sign(hPerSpeed) !== Math.sign(qIndexToOrbit[qix-1].hPerSpeed);
            const isUnsolvable = crossesTangent || (isStraight ?
                Math.abs(hPerSpeed) < S_ON_STRAIGHT_PATH_DISTANCE :
                NON_SOLVABLE_THRESHOLD > sinAbs);
            if (isUnsolvable) {
                solvable = false;
                foldPoints.push([posBody[0], posBody[1]]);
                bP.solvablePoint = solvable;
                //the message describes the last such point, which is the
                //one marked; on a curve, a tangent through S would need the
                //force along the motion to bend it, which is impossible;
                //on a straight stretch, S is on the path's line, on the
                //path or beyond its end, which is possible, but no area is
                //swept about S, and the model's times come from the area
                //swept; that message is in two lines, since in one it's
                //wider than the diagram can be
                if (isStraight) {
                    ssD.nonSolvablePointCaption =
                        'The path lines up with the center of force,';
                    ssD.nonSolvablePointCaption2 =
                        'so it sweeps no area and its timing is undefined.';
                } else {
                    ssD.nonSolvablePointCaption =
                        "The orbit's tangent cannot pass through center of force";
                    ssD.nonSolvablePointCaption2 = '';
                }
            }
        }

        //times come after every point is built, since a path that's
        //straight throughout gets its own speed
        const isStraightPath = qIndexToOrbit.every(stdMod.isStraightAt);
        for (let qix = 0; qix <= Q_STEPS; qix++) {
            const bP = qIndexToOrbit[qix];
            const { ds_dq, hPerSpeed } = bP;
            //------------------------------------------
            // //\\ preparing time array
            //------------------------------------------
            //meaning: dq_dt = dq/dt
            if (isStraightPath) {
                var ds_dt = STRAIGHT_PATH_SPEED;
                var dq_dt = ds_dt/ds_dq;
                var timeAtQ = bP.timeAtQ = 0 === qix ?
                    0 : timeAtQ + delta_q_between_steps / dq_dt;
            } else if (0 === qix) {
                var ds_dt = calculate_ds_dt(bP);
                //Specific angular momentum for first point
                h0 = hPerSpeed * ds_dt;

                var timeAtQ = bP.timeAtQ = 0;
                var dq_dt = ds_dt/ds_dq;
            } else {
                //Know specific angular momentum is constant
                //h0 = h1 = ... = hn
                //Know hPerSpeed * ds/dt = h
                //Sub h = h0 and rearrange
                var ds_dt = h0 / hPerSpeed;

                var dq_dt = ds_dt/ds_dq;
                var timeAtQ = bP.timeAtQ = timeAtQ + delta_q_between_steps / dq_dt;
            }
            bP.dq_dt = dq_dt;
            //------------------------------------------
            // \\// preparing time array
            //------------------------------------------
        }

        // //\\ one or many shapes
        if (!has(sconf, 'RESHAPABLE_ORBIT')) {
            sconf.RESHAPABLE_ORBIT = 1;
        }
        //todo start here apparen duplicate with other builder or
        //svg object duplicates and leaks, this is seen when,
        //we do not add ...P11 in media_upcreate basic,
        if (sconf.RESHAPABLE_ORBIT) {
            if (sconf.RESHAPABLE_ORBIT === 1) {
                ////blocks redraw forever
                sconf.RESHAPABLE_ORBIT = 0;
            }
            ///for static orbit shapes shoult build once per launch,
            ///decoration: builds pivots for scalable decorational orbit
            const ORBIT_STEP = Q_STEPS/orbitXYToDraw_LIMIT;
            for (let oix = 0; oix <= orbitXYToDraw_LIMIT; oix++) {
                let qix = Math.floor(oix * ORBIT_STEP);
                orbitXYToDraw[oix] = qIndexToOrbit[qix].posBody;
            }
        }
        // \\// one or many shapes

        ssD.solvable = solvable;
        ssD.foldPoints = foldPoints;
    }


    function calculateAngleIncrement(posPoint, qix) {
        //Calculate the angle of this point relative to the origin
        //-To avoid error where this is used, imagine splitting the orbit into
        // equally spaced angular increments.  Calculate the angular increment
        // that contains this point, and store it as an integer.
        //-The first qix corresponds to an increment of 0
        //-The last qix corresponds to an increment of ANGLE_INCREMENTS
        //-For some models the angle is sometimes the same as bP.q, and the
        // calculated increment sometimes the same as qix (if ANGLE_INCREMENTS =
        // Q_STEPS).  However that's not always true, and therefore would be
        // unreliable if used for this instead.

        const Q_STEPS = sconf.Q_STEPS;
        const center = sconf.diagramOrigin;
        const x = posPoint[0] - center[0];
        const y = posPoint[1] - center[1];

        //Angle should be from 0 to PI for upper half of points, and PI
        //to 2*PI for lower half.
        const isLowerHalf = (qix > Q_STEPS / 2);
        //Ensure y is always -ve for lower half, and +ve for upper half.
        //Otherwise if eg. y is near 0, a tiny bit of error could cause the
        //sign to flip, meaning the angle won't be calculated correctly.
        const yAdjusted = isLowerHalf ? Math.min(y, -0) : Math.max(y, 0);

        //Calculate angle (upper half 0 to PI, lower half -PI to 0)
        let angle = Math.atan2(yAdjusted, x);
        //Adjust lower half to be from PI to 2*PI
        if (isLowerHalf)
            angle += 2 * Math.PI;

        const incrementsPerRadian = ssD.ANGLE_INCREMENTS / (2*Math.PI);
        //Round to the nearest increment.  This ensures eg. 2*PI +/- a bit of
        //error always results in the maximum increment, rather than ambiguity
        //between 0 vs the maximum increment.
        return Math.round(angle * incrementsPerRadian);
    }


    function calculate_ds_dt(bP) {
        //Calculate speed (ds/dt) of the body at the input point on the orbit

        //Compare the body at the input point, to a point slightly further along
        //the orbit, from the perspective of the input point's tangential and
        //normal directions.  When the body is at the input point, its entire
        //instantaneous velocity is in the tangential direction therefore:
        //v0Tangential = speed
        //v0Normal = 0

        const q2xy = stdMod.q2xy;
        const delta_q_finite_difference = ssD.delta_q_finite_difference;

        //Positions
        const pos0 = bP.posBody;
        //Point slightly further along the orbit.  Ensure much further than
        //delta_q_finite_difference to prevent problems.
        const pos1 = q2xy(bP.q + delta_q_finite_difference * 10);
        const deltaPos = mat.p1_to_p2(pos0, pos1).vector;

        //Calculate normal and tangential components
        const deltaPosNormal = mat.scalarProduct(deltaPos, bP.uNormal);
        const deltaPosTangential = mat.scalarProduct(deltaPos, bP.uTangential);


        //Acceleration (dv/dt) for input point
        const actualForce = stdMod.calculateForce({
            bP,
            ulitmacy: sData.ULTIM_ACTUAL
        });
        //Know F = m * a, assuming m = 1, then a = F; a positive force is
        //centripetal, toward S, which is against r's direction
        const a0 = mat.scaleV(-actualForce, bP.r.unitVec);

        //Calculate normal and tangential components
        const a0Normal = mat.scalarProduct(a0, bP.uNormal);
        const a0Tangential = mat.scalarProduct(a0, bP.uTangential);


        //Normal direction
        //Know deltaPosNormal = v0Normal*t + 1/2*a0Normal*t^2
        //Sub v0Normal = 0 and rearrange for time.  Note that displacement only
        //occurs due to acceleration.
        const t = Math.sqrt(2 * deltaPosNormal / a0Normal);
        //On a straight line no force acts and t has no finite value; the
        //body can move at any constant speed there, so it gets the speed
        //that sweeps area at the rate curves have, h = 1/√2: the actual
        //force, 1/(SY²·PV), is Newton's 2h²/(SY²·PV) with that h
        if (!(t > 0 && Number.isFinite(t))) {
            return Math.SQRT1_2 / Math.abs(bP.hPerSpeed);
        }

        //Tangential direction
        //Know deltaPosTangential = v0Tangential*t + 1/2*a0Tangential*t^2
        //Sub v0Tangential = speed, and rearrange
        const speed = deltaPosTangential / t - a0Tangential * t / 2;
        //Ensure always +ve as interested in magnitude only
        return Math.abs(speed);
    }
})();
