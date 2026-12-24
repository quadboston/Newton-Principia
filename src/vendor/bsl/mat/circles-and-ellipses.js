(function () {
    const mat     = window.b$l.sn('mat');

    mat.ellipse = ellipse;
    mat.polar_ellipse = polar_ellipse;
    mat.circumscribeCircleOverChordAndBothNormals = circumscribeCircleOverChordAndBothNormals;
    return;


    ///definition:  ellipse = ((x-x0)/a)^2 + (y-y0)/b)^2 = 1;
    ///input:       ellipse = r = [ a*cos(t+t0) + x0, b*sin(t+t0) + y0 ];
    //              if given, rotationRads rotates around position x0,y0;
    ///returns:     point x,y at parameter t
    function ellipse(args) {
        const { t, a, b, x0, y0 } = args;
        const t0 = args.t0 || 0;
        const rotationRads = args.rotationRads || 0;
        const rC = Math.cos(rotationRads);
        const rS = Math.sin(rotationRads);

        const cos = Math.cos(t+t0);
        const sin = Math.sin(t+t0);
        const xx = a*cos; //real coordinate
        const yy = b*sin;

        const x = xx * rC - yy * rS + x0;
        const y = xx * rS + yy * rC + y0;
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
        const ro = latus2 * inve;
        const point = [ro*cosQ+focus[0], ro*sinQ+focus[1]];
        const drodq = -e*sinFi*inve*inve;
        const drdqX = drodq * cosQ - inve * sinQ;
        const drdqY = drodq * sinQ + inve * cosQ;
        const a = 1/Math.sqrt(drdqX*drdqX + drdqY*drdqY);
        const tangent = [drdqX * a, drdqY * a]; //=unit tangent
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
        const norm2 = [-chord[1], chord[0]];
        //sum of two vectors gives: norm2*l+chord=AG=[0,G]
        const l = -chord[0]/norm2[0];
        const G = norm2[1]*l + chord[1];
        return [0, G];
    }
})();
