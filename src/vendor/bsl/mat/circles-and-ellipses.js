(function () {
    const mat = window.b$l.sn('mat');
    mat.pointOnEllipse = pointOnEllipse;
    mat.pointOnConic = pointOnConic;
    mat.verticalDiameter = verticalDiameter;
    return;


    //returns the point { x, y } at parameter t of the ellipse
    //  [a*cos(t+t0), b*sin(t+t0)],
    //rotated by rotationRads and then moved to center x0, y0
    function pointOnEllipse({ t, a, b, x0, y0, t0, rotationRads }) {
        const angle = t + (t0 || 0);
        const [x, y] = mat.rotatesVect(
            [a*Math.cos(angle), b*Math.sin(angle)],
            rotationRads || 0,
        );
        return { x: x + x0, y: y + y0 };
    }


    //returns, for the conic r = latus2 / (1 - e*cos(q - q0)) around its focus:
    //  point    the position at angle q
    //  tangent  the unit tangent vector there
    //  ro       the distance r from the focus, negative on the second branch
    //           of a hyperbola
    function pointOnConic({
        q,
        q0,     //angle of the conic's axis
        e,      //eccentricity
        latus2, //half of the latus rectum
        focus,  //position of the focus
    }) {
        const cosQ = Math.cos(q);
        const sinQ = Math.sin(q);

        const denominator = 1 - e*Math.cos(q-q0);
        const inverse = Math.abs(denominator) < 1e-30 ? 1e+30 : 1/denominator;
        const ro = latus2 * inverse;
        const point = [ro*cosQ + focus[0], ro*sinQ + focus[1]];

        //derivatives with respect to q, divided by latus2, which has no
        //effect on the unit tangent
        const dr_dq = -e*Math.sin(q-q0)*inverse*inverse;
        const dx_dq = dr_dq*cosQ - inverse*sinQ;
        const dy_dq = dr_dq*sinQ + inverse*cosQ;
        const scale = 1/Math.sqrt(dx_dq*dx_dq + dy_dq*dy_dq);
        const tangent = [dx_dq*scale, dy_dq*scale];
        return { point, tangent, ro };
    }


    //A circle passes through A and B, and its diameter from A is vertical.
    //Returns the height of the diameter's other end above A, negative if it's
    //below A.
    function verticalDiameter(A, B) {
        const dx = B[0] - A[0];
        const dy = B[1] - A[1];
        //an angle inscribed in a semicircle is right, so the line from B to
        //the diameter's other end is perpendicular to AB
        return dx*(dx/dy) + dy;
    }
})();
