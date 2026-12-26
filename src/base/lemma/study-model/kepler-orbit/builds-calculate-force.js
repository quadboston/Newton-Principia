///notations are from Prop6, cor. 5,
(function () {
    var { mat, stdMod, sconf, ssD, sData, } = window.b$l.apptree({
        stdModExportList: {
            calculateForce,
            calculateDqSubstituteActualForce,
            substitutesActualForce,
            isStraightAt,
        }, });
    ssD.DT_SUBSTITUTE_ACTUAL_FORCE = 0.0001;
    //where the radius of curvature is this large or larger, in model units,
    //the curve is treated as straight; on a straight line the computed
    //radius is about 10^7 or more, from rounding, rather than infinite
    const STRAIGHT_CURVATURE_RADIUS = 1e6;
    return;


    ///true where the curve is straight at orbit point bP: no force acts
    ///there, and the center of curvature has no finite position
    function isStraightAt(bP) {
        return !(Math.abs(bP.radiusOfCurvature) < STRAIGHT_CURVATURE_RADIUS);
    }


    function calculateDqSubstituteActualForce() {
        //Convert DT_SUBSTITUTE_ACTUAL_FORCE to an equivalent Dq value

        //For every possible position along the orbit (point P positions), the
        //point where the substitution for each of them must occur can be
        //calculated.  This is done by adding DT_SUBSTITUTE_ACTUAL_FORCE to the
        //time at each point P position.  The delta between the q values at both
        //those points can then be calculated.

        //When dragging point P, Dq and the curves on the graph stay the same.
        //Also note the delta q values calculated for the substitution, are
        //usually different for each possible position of point P.  This means
        //if the substitution must occur for even one possible position of point
        //P, it must occur for all of them.  Therefore the equivalent Dq
        //substitution value will be the maximum delta q value.

        //Only run this function if q is the free variable
        if (sconf.TIME_IS_FREE_VARIABLE)
            return;

        const Q_STEPS = sconf.Q_STEPS;
        const qIndexToOrbit = ssD.qIndexToOrbit;

        //Start at 0 because shouldn't be negative (distance between Q and P
        //must be 0 or greater)
        let delta_q_max = 0;

        for (let qix = 0; qix <= Q_STEPS; qix++) {
            const bP = qIndexToOrbit[qix]; //body point data
            const timeP = bP.timeAtQ;

            const timeOffset = timeP + ssD.DT_SUBSTITUTE_ACTUAL_FORCE;
            const qOffset = stdMod.convertTimeTo_q(timeOffset);

            if (qOffset != null) {
                const qP = bP.q;
                const delta_q = qOffset - qP;
                delta_q_max = Math.max(delta_q_max, delta_q);
            }
        }

        ssD.DqSubstituteActualForce = delta_q_max;


        //todo
        //Add models here that have been checked
        switch (sconf.sappId) {
            case "b1sec2prop9":
                return;
        }
        console.warn(
            "At the time of writing this, most models don't use q as the " +
            "free variable.  Therefore if a model is switched to use it, the " +
            "force substitution that occurs when Q is close to P, needs to " +
            "be checked to ensure it works correctly."
        );
        //This can be checked by moving Q close to, and at P, for different
        //arrangements (eg. drag point A to adjust the orbit, S to adjust the
        //center of forces etc.).  Then check for issues such as the following:
        //-Errors in the console
        //-NaN data points for the estimated force curve
        //-Jagged/noisy estimated force curve
    }


    ///Returns the force at orbit point bP: positive when centripetal,
    ///toward S, and negative when centrifugal
    function calculateForce({
        parq, //orbit argument
        bP,   //orbit point P rack
        Dt,
        Dq,
        ulitmacy,
    }) {
        const substituteActualForce = substitutesActualForce({ Dt, Dq });
        const isUlitmacyForActualForce = (ulitmacy === sData.ULTIM_ACTUAL);

        // //Can be enabled temporarily for testing if needed
        // if (bP.qix === 0 && !isUlitmacyForActualForce) {
        //     const message = `substituteActualForce = ${substituteActualForce}`;
        //     if (substituteActualForce) {
        //         console.warn(message);
        //     } else {
        //         console.log(message);
        //     }
        // }

        let force = (isUlitmacyForActualForce || substituteActualForce) ?
            calculateActualForce({ bP }) :
            calculateEstimatedForce({ parq, bP });

        //The functions above give the force as 1/(SY²·PV), as in prop 6,
        //cor. 3, or tending to it.  A prop that sets forceCoefficient, c,
        //has the force c/(SY²·PV), and since that's 2h²/(SY²·PV), c also
        //sets the areal constant h, and so the speed, in builds-orbit.js;
        //props 10 and 11 choose c so that every orbit has the same force
        //law, which lets forces be compared across orbits.
        if (stdMod.forceCoefficient)
            force *= stdMod.forceCoefficient();
        return force;
    }


    ///When Q is close to P, the estimated force calculation can have issues
    ///such as noise.  Therefore if close enough the actual force is
    ///substituted to prevent issues.
    function substitutesActualForce({ Dt, Dq }) {
        if (!sconf.TIME_IS_FREE_VARIABLE) {
            //"<=" not "<", because if both values are 0, the substitution
            //should still occur
            return Dq <= ssD.DqSubstituteActualForce;
        }
        return Dt <= ssD.DT_SUBSTITUTE_ACTUAL_FORCE;
    }


    function calculateActualForce({
        bP    //orbit point P rack
    }) {
        //with S on a straight line, SY is rounding error too, and the
        //formula below would give noise of any size and sign
        if (isStraightAt(bP)) {
            return 0;
        }
        //prop 6, cor. 3: Y is the foot of the perpendicular from S to the
        //tangent at P, and PV is the chord of the circle of curvature at P
        //that passes through S
        const P = bP.posBody;
        const S = bP.posCenterOfForces;
        const V = bP.curvatureChordSecondPoint;
        const Y = bP.projectionOfCenterOnTangent;

        const SY = mat.p1_to_p2(S, Y).abs;
        const PtoV = mat.p1_to_p2(P, V);
        const force = 1 / (SY ** 2 * PtoV.abs);

        //the chord from P toward V points toward S where the force is
        //centripetal
        const sign = calculateSign(bP, PtoV.vector);
        return sign * force;
    }


    function calculateEstimatedForce({
        parq, //orbit argument
        bP    //orbit point P rack
    }) {
        ///builds estimated force as displacement/area^2,
        ///displacement = QR, area = QT*SP,
        const q2xy = stdMod.q2xy;
        const Q = q2xy(parq);
        const P = bP.posBody;
        const S = bP.posCenterOfForces;
        const R = mat.linesCross(
            bP.uTangential, P, //direction, start
            [P[0]-S[0], P[1]-S[1]], Q, //direction, start
        );
        const QR0 = Q[0]-R[0];
        const QR1 = Q[1]-R[1];
        const QR = Math.sqrt(QR0*QR0 + QR1*QR1);

        const T = mat.dropPerpendicular(Q, S, P)
        const QT0 = Q[0]-T[0];
        const QT1 = Q[1]-T[1];
        const QT = Math.sqrt(QT0*QT0 + QT1*QT1);
        const SP = bP.r.abs;
        const area = SP*QT;
        const force = QR/(area*area);

        const sign = calculateSign(bP, [QR0, QR1]);
        return sign * force;
    }


    ///Returns 1 when direction points toward S, as a centripetal force
    ///does, and -1 when it points away from S
    function calculateSign(bP, direction) {
        //Calculate by comparing directions of the following vectors
        const r = bP.r; //from S to P
        return -Math.sign(r.vector[0]*direction[0] + r.vector[1]*direction[1]);
    }
})();
