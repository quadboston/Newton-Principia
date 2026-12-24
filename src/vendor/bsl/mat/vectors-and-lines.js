// //\\// Simple matrix operations.
//        (c) 2017 Konstantin Kirillov. License MIT.
//        Origin taken from: /var/www/html/bids/done/SMALL/ww/calibrator/now/vendor/btb/matrix.js. Nov. 2014.


(function (window) {
    const ns	    = window.b$l;
    const mat     = ns.sn('mat');

    mat.rotatesVect         = rotatesVect;
    mat.unitVector          = unitVector;
    mat.unitAndNormal   = unitAndNormal;
    mat.p1_to_p2            = p1_to_p2;
    mat.linesCross          = linesCross;
    mat.dropPerpendicular   = dropPerpendicular;
    mat.pointAlongLine            = pointAlongLine;
    mat.lineSegmentsCross   = lineSegmentsCross;
    mat.angleBetweenLines   = angleBetweenLines;
    mat.linearCombination                  = linearCombination;
    mat.scalarProduct       = scalarProduct;
    mat.squaredDistance     = squaredDistance;
    mat.lengthOf            = lengthOf;
    return;


    /*
        Purpose:    to get aA+bB,  combination of vectors A and B,
        Action:     returns vectors linear combination aA+bB
        Condition:  for 2 dimensional vectors
        Input:
            arguments signature options:
                A,B     - sum of A,B
                a,A     - product aA
                A,b,B   - comb A+bB
                a,A,b,B - comb aA+bB
    */
    function linearCombination(arg) {
        let a = 1;
        let b = 1;
        let B = [0, 0];
        let A;
        const ar = arguments;

        if (typeof ar[0] === 'number') {
            a = ar[0]; A = ar[1];
            if (ar.length === 4) { b = ar[2]; B = ar[3]; }
        } else {
            A = ar[0];
            if (ar.length === 3) {
                b = ar[1];
                B = ar[2];
            } else {
                B = ar[1];
            }
        }
        return [
                    a*A[0]+b*B[0],
                    a*A[1]+b*B[1]
               ];
    }


    ///gets vector's abs value and its direction
    function unitVector(vector) {
        const v2 = vector[0]*vector[0] + vector[1]*vector[1];
        const abs = Math.sqrt(v2);
        const unitVec = abs < 1e-40 ? [0, 0] : [vector[0]/abs, vector[1]/abs];
        return {
            abs,
            v2, //square of vector, todo minor discrepancy: must be abs*abs
            unitVec,
        };
    }


    ///gets scalar product of two vectors,
    ///mostly for shortening names of variables
    function scalarProduct(
        v1,
        v2,
    ) {
        return v1[0]*v2[0] + v1[1]*v2[1];
    }

    ///rotates two-dimenstional vector anti-clockwidse
    function rotatesVect(v, angle,
        sn, cs // sin or cos - alternative arguments
    ) {
        if (typeof angle !== 'undefined') {
            sn = Math.sin(angle);
            cs = Math.cos(angle);
        }
        return [
            v[0] * cs - v[1] * sn,
            v[0] * sn + v[1] * cs,
        ];
    }


    ///Given 2d-vector in input, returns unit normal to it.
    ///Normal = anticlockwise-PI/2-turned-given-vector.
    ///If abs < 1e-100, then norm and unit are constructed arbitrarily,
    function unitAndNormal(vector) {
        const v2 = vector[0]*vector[0] + vector[1]*vector[1];
        const abs = Math.sqrt(v2);
        const unit = abs < 1e-100 ? [1, 0] : [vector[0]/abs, vector[1]/abs,];
        const norm = [-unit[1], unit[0]];
        return { abs, norm, unit };
    }


    ///gets vector's abs value and it's direction for vector p2-p1
    function p1_to_p2(
        p1,
        p2,
    ) {
        const vector = [p2[0]-p1[0], p2[1]-p1[1]];
        const res = unitVector(vector);
        res.vector = vector;
        return res;
    }


    //intersection of two lines to be found:
    //u,u' are (non necessarily unit) vectors, v,v' initial positions,
    //q,q' line parameters:
    //q*u + v = q'*u' + v' needs to be solved against q,q' to find the cross
    //or xu - yus = vs - v = z, when q,q' are renamed with x,y
    function linesCross(
        u,  //direction-1
        v,  //start-1
        us, //direction-2'
        vs  //start-2'
    ) {
        const inverse = mat.inverse2x2([
            [u[0], -us[0]],
            [u[1], -us[1]]]);
        const A = inverse[0][0];
        const B = inverse[0][1];

        //var free members
        const z0 = vs[0] - v[0];
        const z1 = vs[1] - v[1];
        //finds parameters x,y
        const x = A*z0 + B*z1;
        //var y = C*z0 + D*z1;
        const r = [x*u[0]+v[0], x*u[1]+v[1]];

        //to check the job, compare r and rs, they must be equal
        //var rs = [y*us[0]+vs[0], y*us[1]+vs[1]];

        return r;
    }


    ///returns intersection of two lines built upon line segments
    ///(A,B) and (AS,BS)
    function lineSegmentsCross(A, B, AS, BS) {
        const u = [B[0] - A[0], B[1] - A[1]];
        const us = [BS[0] - AS[0], BS[1] - AS[1]];
        return linesCross(u, A, us, AS);
    }


    ///drops perpendicular which starts at point S and is
    ///a perpendicular to line segment AB,
    ///input:   point S and two points A,B
    ///returns: endPoint of perpendicular which is a point at cross of perpendicular and line AB
    function dropPerpendicular(S, A, B) {
        //direction of line AB = line segment from start point A to end point B
        const u = [B[0] - A[0], B[1] - A[1]];
        //start point of line AB
        const v = [A[0],        A[1]];

        //direction of the perpendicular to line AB
        const us = [u[1], -u[0]];
        //start point of the perpendicular
        const vs = S;

        return linesCross(u, v, us, vs);
    }


    ///*****************************************
    /// possible mess:
    /// compare: this may replace this sub:
    ///         mat.pointAlongLine( 1, null, null, rg.p.pos, uu, udir * sop.Kepler_v )
    ///         mat.linearCombination( sop.Kepler_v*udir, uu, 1, rg.p.pos )
    ///*****************************************
    ///adds t*vector to point start
    ///inputs:    A,B,start - 2-dim. vectors,
    ///           t - distance parameter,
    ///returns:   u = start + (B-A)*t
    ///
    ///variant: canonical: res = pointAlongLine(... = A + (B-A)t,
    ///variant: res = pointAlongLine(... = A + direction * directionLength
    ///variant: res = pointAlongLine(... = start + direction * directionLength
    ///variant: res = pointAlongLine(... = start + direction * t
    function pointAlongLine(
        t,      //t - distance parameter,
        A,
        B,
        start, //optional
        direction, //direction with scale instead of A, B
        directionLength, //superceedes t, "direction" and "B-A": sets distance
                         //from point A
    ) {
        start = start || A;
        let u = direction || [B[0] - A[0], B[1] - A[1]];
        if (directionLength) {
            u = unitVector(u).unitVec;
            t = directionLength;
        }
        return [start[0] + u[0]*t, start[1] + u[1]*t];
    }

    ///partially tested
    ///inputs:  vector1=[ startPoint, endPoint ],
    ///         vector2=[ startPoint, endPoint ],
    ///outputs: angele from vector1 to vector2 in range (-PI,PI],
    ///         counterclockwise direction is positive,
    function angleBetweenLines([
        vector1,
        vector2,
    ]) {
        const unitVector1 = p1_to_p2(vector1[0], vector1[1]).unitVec;
        const unitVector2 = p1_to_p2(vector2[0], vector2[1]).unitVec;
        const cos = unitVector1[0]*unitVector2[0] + unitVector1[1]*unitVector2[1];
        const sin = unitVector1[0]*unitVector2[1] - unitVector1[1]*unitVector2[0];
        return { cos, sin, angle: Math.atan2(sin, cos) };
    }


    function squaredDistance(p1, p2) {
        const dx = p1.pos[0] - p2.pos[0];
        const dy = p1.pos[1] - p2.pos[1];
        return dx * dx + dy * dy;
    }


    function lengthOf(pt1, pt2) {
        return Math.sqrt(mat.squaredDistance(pt1, pt2)); ;
    }
})(window);
