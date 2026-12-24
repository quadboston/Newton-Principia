// //\\// Operations on vectors, points and lines.
//        (c) 2017 Konstantin Kirillov. License MIT.
//
//        A vector or a point is an array [x, y].


(function () {
    const mat = window.b$l.sn('mat');
    mat.addV                = addV;
    mat.subV                = subV;
    mat.scaleV              = scaleV;
    mat.linearCombination   = linearCombination;
    mat.scalarProduct       = scalarProduct;
    mat.rotatesVect         = rotatesVect;
    mat.unitVector          = unitVector;
    mat.unitAndNormal       = unitAndNormal;
    mat.p1_to_p2            = p1_to_p2;
    mat.squaredDistance     = squaredDistance;
    mat.lengthOf            = lengthOf;
    mat.angleBetweenLines   = angleBetweenLines;
    mat.linesCross          = linesCross;
    mat.lineSegmentsCross   = lineSegmentsCross;
    mat.dropPerpendicular   = dropPerpendicular;
    mat.pointAlongLine      = pointAlongLine;
    return;


    // //\\ vectors
    function addV(v1, v2) {
        return v1.map((coordinate, i) => coordinate + v2[i]);
    }


    function subV(v1, v2) {
        return v1.map((coordinate, i) => coordinate - v2[i]);
    }


    function scaleV(scale, v) {
        return v.map(coordinate => scale * coordinate);
    }


    //returns aA + bB, where a and b are numbers, and A and B are vectors;
    //the arguments can be:
    //  A, B        for  A + B
    //  A, b, B     for  A + bB
    //  a, A        for  aA
    //  a, A, b, B  for  aA + bB
    function linearCombination(...args) {
        const a = typeof args[0] === 'number' ? args.shift() : 1;
        const A = args.shift();
        const b = typeof args[0] === 'number' ? args.shift() : 1;
        const B = args.length ? args[0] : [0, 0];
        return [a*A[0] + b*B[0], a*A[1] + b*B[1]];
    }


    function scalarProduct(v1, v2) {
        return v1[0]*v2[0] + v1[1]*v2[1];
    }


    //rotates a vector counterclockwise
    function rotatesVect(v, angle) {
        const sin = Math.sin(angle);
        const cos = Math.cos(angle);
        return [
            v[0]*cos - v[1]*sin,
            v[0]*sin + v[1]*cos,
        ];
    }


    //returns:
    //  abs      the vector's length
    //  v2       the length squared
    //  unitVec  the vector's direction, [0, 0] if its length is 0
    function unitVector(vector) {
        const v2 = scalarProduct(vector, vector);
        const abs = Math.sqrt(v2);
        const unitVec = abs < 1e-40 ? [0, 0] : [vector[0]/abs, vector[1]/abs];
        return { abs, v2, unitVec };
    }


    //returns:
    //  abs     the vector's length
    //  unit    the vector's direction, [1, 0] if its length is 0
    //  normal  the direction 90° counterclockwise from unit
    function unitAndNormal(vector) {
        const abs = Math.sqrt(scalarProduct(vector, vector));
        const unit = abs < 1e-100 ? [1, 0] : [vector[0]/abs, vector[1]/abs];
        const normal = [-unit[1], unit[0]];
        return { abs, unit, normal };
    }
    // \\// vectors


    // //\\ points
    //returns the vector from p1 to p2, together with what unitVector
    //returns for it
    function p1_to_p2(p1, p2) {
        const vector = [p2[0]-p1[0], p2[1]-p1[1]];
        return { ...unitVector(vector), vector };
    }


    //p1 and p2 are registry points, with their positions in "pos"
    function squaredDistance(p1, p2) {
        const dx = p1.pos[0] - p2.pos[0];
        const dy = p1.pos[1] - p2.pos[1];
        return dx * dx + dy * dy;
    }


    //distance between registry points p1 and p2
    function lengthOf(p1, p2) {
        return Math.sqrt(squaredDistance(p1, p2));
    }
    // \\// points


    // //\\ lines
    //angle from the direction of line 1 to the direction of line 2, from -π
    //to π, positive counterclockwise; a line is [startPoint, endPoint]
    function angleBetweenLines([line1, line2]) {
        const u1 = p1_to_p2(line1[0], line1[1]).unitVec;
        const u2 = p1_to_p2(line2[0], line2[1]).unitVec;
        const cos = scalarProduct(u1, u2);
        const sin = u1[0]*u2[1] - u1[1]*u2[0];
        return Math.atan2(sin, cos);
    }


    //returns the point where two lines cross; each line is given by a
    //direction, of any length, and a point on the line
    function linesCross(direction1, point1, direction2, point2) {
        //The crossing point is
        //  point1 + t1*direction1 = point2 + t2*direction2,
        //which is a pair of equations, for x and y, in the unknowns t1, t2:
        //  t1*direction1 - t2*direction2 = point2 - point1
        const [t1_row] = mat.inverse2x2([
            [direction1[0], -direction2[0]],
            [direction1[1], -direction2[1]],
        ]);
        const dx = point2[0] - point1[0];
        const dy = point2[1] - point1[1];
        const t1 = t1_row[0]*dx + t1_row[1]*dy;
        return [t1*direction1[0] + point1[0], t1*direction1[1] + point1[1]];
    }


    //returns the point where lines AB and CD cross
    function lineSegmentsCross(A, B, C, D) {
        const AB = [B[0] - A[0], B[1] - A[1]];
        const CD = [D[0] - C[0], D[1] - C[1]];
        return linesCross(AB, A, CD, C);
    }


    //returns the foot of the perpendicular from point P to line AB
    function dropPerpendicular(P, A, B) {
        const AB = [B[0] - A[0], B[1] - A[1]];
        const perpendicular = [AB[1], -AB[0]];
        return linesCross(AB, A, perpendicular, P);
    }


    //returns start + fraction*(B - A), which is on line AB when start is A
    function pointAlongLine(fraction, A, B, start = A) {
        return [
            start[0] + (B[0] - A[0])*fraction,
            start[1] + (B[1] - A[1])*fraction,
        ];
    }
    // \\// lines
})();
