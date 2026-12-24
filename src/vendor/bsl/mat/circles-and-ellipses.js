(function () {
    var mat     = window.b$l.sn('mat');

    mat.ellipse = ellipse;
    mat.polar_ellipse = polar_ellipse;
    mat.circumscribeCircleOverChordAndBothNormals = circumscribeCircleOverChordAndBothNormals;
    return;


    ///definition:  ellipse = ((x-x0)/a)^2 + (y-y0)/b)^2 = 1;
    ///input:       ellipse = r = [ a*cos(t+t0) + x0, b*sin(t+t0) + y0 ];
    //              if given, rotationRads rotates around position x0,y0;
    ///returns:     point x,y at parameter t
    function ellipse(args) {
        var { t, a, b, x0, y0, t0, rotationRads } = args;
        rotationRads = rotationRads || 0;
        var rC = Math.cos(rotationRads);
        var rS = Math.sin(rotationRads);
        var t0 = t0 || 0;

        var cos = Math.cos(t+t0);
        var sin = Math.sin(t+t0);
        var xx = a*cos; //real coordinate
        var yy = b*sin;

        var x = xx * rC - yy * rS + x0;
        var y = xx * rS + yy * rC + y0;
        return { x, y };
    }


    function polar_ellipse({
        q,      //angle
        q0,     //starting angle
        e,      //excentricity
        latus2, //half of the latus rectum
        focus,
    }) {
        const fi = q-q0;
        const cosFi = Math.cos(fi);
        const sinFi = Math.sin(fi);
        const cosQ = Math.cos(q);
        const sinQ = Math.sin(q);

        const e1 = 1-e*cosFi;
        const inve = Math.abs(e1) < 1e-30 ? 1e+30 : 1/e1;
        let ro = latus2 * inve;
        let point = [ro*cosQ+focus[0], ro*sinQ+focus[1]];
        {
            const drodq = -e*sinFi*inve*inve;
            const drdqX = drodq * cosQ - inve * sinQ;
            const drdqY = drodq * sinQ + inve * cosQ;
            const a = 1/Math.sqrt(drdqX*drdqX + drdqY*drdqY);
            var tangent = [drdqX * a, drdqY * a]; //=unit tangent
        }
        return { point, tangent, ro };
    }


    ///Assumptions:
    ///     diameter is paralell to axis x=0,
    ///Returns:
    ///     vector relative to point A.
    function circumscribeCircleOverChordAndBothNormals(
        chord,  //alternative-A-from-AB
        A,      //alternative-A-from-AB
        B,      //alternative-A-from-AB
    ) {
        ///if par. chord is missed, chord is set by points A, B
        if (!chord) {
            chord = [B[0] - A[0], B[1] - A[1]];
        }
        //this is a norm to chord:
        var norm2 = [-chord[1], chord[0]];
        //sum of two vectors gives: norm2*l+chord=AG=[0,G]
        var l = -chord[0]/norm2[0];
        var G = norm2[1]*l + chord[1];
        return [0, G];
    }
})();
