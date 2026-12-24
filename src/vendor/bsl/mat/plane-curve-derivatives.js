(function () {
    const { mat, mcurve } = window.b$l.nstree();
    mcurve.planeCurveDerivatives = planeCurveDerivatives;

    //step of the curve's parameter q for the finite differences
    const delta_q = 0.0001;
    //less curvature counts as this much, to keep the radius finite
    const MIN_CURVATURE = 1e-200;
    return;


    //Finds the tangent, the curvature and related values at one point of a
    //curve, which is the orbit of a body around a center of forces.
    function planeCurveDerivatives({
        // **api-input---plane-curve-derivatives

        pointOnCurve, //the curve: a function from q to position [x, y]
        q, //the curve's parameter, not to be confused with point Q
        posCenterOfForces = [0, 0],
    }) {
        //These vectors are positions on the diagram, relative to the diagram
        //origin.  Note they use a different origin than the r (position)
        //vectors, that are relative to the center of forces.
        const posBody   = pointOnCurve(q);
        //Two points on the orbit offset slightly from the body
        const posPlus   = pointOnCurve(q + delta_q);
        const posMinus  = pointOnCurve(q - delta_q);


        //Note for the dr/dq and d²r/dq² calculations:
        //-Relative positions are used, meaning the origin of the vectors must
        // be the same, however it doesn't matter what origin is used.
        //-The central difference method is used to improve accuracy (two points
        // offset from the body, rather than one and the body).  An example is
        // calculating the direction of the tangent.  If the body is on the
        // right side of an ellipse, two points results in a vertical line,
        // which is the same as the actual tangent.  However one point results
        // in a line that's only near vertical, which is less accurate.
        //-They calculate (approximate) instantaneous values.  While average
        // values are calculated, given delta_q is very small, they approach
        // instantaneous values for example:
        //   Δr/Δq  ~=  dr/dq
        //   Δs/Δq  ~=  ds/dq
        //  |dr/dq| ~= |ds/dq|


        //Calculate dr/dq (not the same as dr/dt)
        //Know dr/dq = (r₂ - r₁) / delta_q
        //Sub the following values (delta_q apart from each other)
        //r₂ = (posPlus + posBody) / 2
        //r₁ = (posBody + posMinus) / 2
        //dr/dq = ((posPlus + posBody) / 2 - (posBody + posMinus) / 2) / delta_q
        //dr/dq = ((posPlus + posBody) - (posBody + posMinus)) / (2 * delta_q)
        const dr_dq = [(posPlus[0] - posMinus[0])/(2*delta_q),
                        (posPlus[1] - posMinus[1])/(2*delta_q),];
        const ds_dq_squared = dr_dq[0]**2 + dr_dq[1]**2;
        const ds_dq         = Math.sqrt(ds_dq_squared);
        const uTangential   = [dr_dq[0] / ds_dq, dr_dq[1] / ds_dq];


        //Calculate d²r/dq² (not the same as d²r/dt²)
        //Know d²r/dq² = ((dr/dq)₂ − (dr/dq)₁) / delta_q
        //Sub the following values (delta_q apart from each other)
        //(dr/dq)₂ = (posPlus - posBody) / delta_q
        //(dr/dq)₁ = (posBody - posMinus) / delta_q
        //
        //d²r/dq² = ((posPlus - posBody) - (posBody - posMinus)) / delta_q**2
        //d²r/dq² = ((posPlus - posBody) + (posMinus - posBody)) / delta_q**2

        //Know sagitta = midpointChord - midpointArc
        //Know midpointChord = (posPlus + posMinus) / 2
        //Know midpointArc   = posBody
        //sagitta   = (posPlus + posMinus) / 2 - posBody
        //sagitta*2 = (posPlus + posMinus) - 2 * posBody
        //sagitta*2 = (posPlus - posBody) + (posMinus - posBody)
        const sagittaX2 = [(posPlus[0]-posBody[0])+(posMinus[0]-posBody[0]),
                           (posPlus[1]-posBody[1])+(posMinus[1]-posBody[1])];
        const d2r_dq2 = [sagittaX2[0]/(delta_q**2), sagittaX2[1]/(delta_q**2)];


        //Calculate the curvature = |dr/dq x d²r/dq²| / |dr/dq|³
        //The cross product is positive where the curve bends counterclockwise
        const crossProduct = dr_dq[0]*d2r_dq2[1] - dr_dq[1]*d2r_dq2[0];
        const curvature = Math.abs(crossProduct) / (ds_dq_squared*ds_dq);
        const radiusOfCurvature =
            curvature < MIN_CURVATURE ? 1/MIN_CURVATURE : 1/curvature;

        //unit vector from the body toward the center of curvature, which is
        //the tangent turned by 90° in the direction the curve bends
        const uNormal = crossProduct < 0 ?
            [uTangential[1], -uTangential[0]] : //clockwise
            [-uTangential[1], uTangential[0]];  //counterclockwise

        const bodyToCenterOfCurvature = mat.scaleV(radiusOfCurvature, uNormal);
        const centerOfCurvature = mat.addV(bodyToCenterOfCurvature, posBody);


        //Calculate r (position of body relative to center of forces), includes
        //vector and related values.
        const r = mat.p1_to_p2(posCenterOfForces, posBody);


        //omega is the angle from r to the tangent
        const sinOmega = r.unitVec[0]*uTangential[1] - r.unitVec[1]*uTangential[0];
        const cosOmega = mat.scalarProduct(r.unitVec, uTangential);


        //Point V in Newton's Prop. 6: the line from the body through the center
        //of forces meets the circle of curvature again at V.  The chord PV is
        //the projection of the circle's diameter on that line.
        const halfChord = mat.scalarProduct(r.unitVec, bodyToCenterOfCurvature);
        const bodyToV = mat.scaleV(halfChord*2, r.unitVec);
        const curvatureChordSecondPoint = mat.addV(bodyToV, posBody);


        //Point Y in Newton's Prop. 6: the foot of the perpendicular from the
        //center of forces to the tangent.
        const distanceToY = -mat.scalarProduct(r.vector, uTangential);
        const bodyToY = mat.scaleV(distanceToY, uTangential);
        const projectionOfCenterOnTangent = mat.addV(bodyToY, posBody);


        //Calculate specific angular momentum per speed
        //Know h = r x v
        //Sub  v = u * ds/dt
        //h = r x u * ds/dt
        //h / (ds/dt) = r x u
        //Sub hPerSpeed = h / (ds/dt)
        const hPerSpeed = r.vector[0]*uTangential[1] - r.vector[1]*uTangential[0];


        return {
            q,
            posCenterOfForces,
            // **api-output---plane-curve-derivatives
            posBody,

            r,

            ds_dq,
            uTangential, //unit tangent vector

            uNormal,
            radiusOfCurvature,
            centerOfCurvature,
            curvatureChordSecondPoint,
            projectionOfCenterOnTangent,

            hPerSpeed,

            sinOmega,
            cosOmega,
        };
    }
})();
