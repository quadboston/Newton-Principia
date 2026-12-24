(function () {
    var ns	    = window.b$l;
    var mat     = ns.sn('mat');

    (function () {
        //todm: need a generic math module, put this
        //there:
        var p = 1;
        var powersOf2 = [p];
        for (var i = 1; i < 61; i++) {
            p *= 2;
            powersOf2[i] = p;
        }
        mat.powersOf2 = powersOf2;
        mat.degToRad = degToRad;
        mat.radToDeg = radToDeg;
        mat.polar_ellipse = polar_ellipse;
    })();


    ///Returns:  [] if no solutions
    ///          [ number ] if one solution
    ///          [ number, number ] if real solutions
    ///          [ [...], [...] ] if complex solutions
    ///
    ///Version history: similar to used in .../square/...
    ///                 /march18-98-bezier-threads-predelivey/js/paint-bubbles-and-threads.js
    mat.squarePolyRoot = function (aa, bb, cc) {
        if (aa === 0) {
            if (bb === 0) {
                return cc === 0 ? [1, 2, 3] : [];
            } else {
                return [-cc/bb];
            }
        } else {
            var scale = 1 / (2 * aa);
            var center = -bb * scale;
            var discr = bb*bb - 4*aa*cc;
            if (discr < 0) {
                var complex = 1;
                discr = -discr;
            }
            var main = Math.sqrt(discr) * scale;
            return complex ?
                [[center, main], [center, -main]] :
                [center+main, center-main];
        }
    };

    //:tests it by not going too far
    //ccc( '0, 0, -2: []        =', mat.squarePolyRoot( 0, 0, -2 ) );
    //ccc( '0, 1, -2: [2]       =', mat.squarePolyRoot( 0, 1, -2 ) );
    //ccc( '1,-2,  0: [0,2]     =', mat.squarePolyRoot( 1, -2, 0 ) );
    //ccc( '1,-2,  2: [1+i, 1-i]=', mat.squarePolyRoot( 1, -2, 2 ) );

    mat.ellipse = ellipse;
    return;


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

    //converts angle from degrees to radians
    function degToRad(angle) {
        return angle / 180 * Math.PI;
    }

    //converts angle from radians to degrees
    function radToDeg(angle) {
        return angle * 180 / Math.PI;
    }
})();
