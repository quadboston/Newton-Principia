(function () {
    var mat     = window.b$l.sn('mat');
    var integral    = window.b$l.sn('integral', mat);

    mat.poly = poly;
    mat.squarePolyRoot = squarePolyRoot;
    integral.polynomial = polynomial;
    return;


    ///Calculates polynomial.
    ///Loops from low-coefficients to high which gives inaccurate accuracy for long polynomials.
    function poly(x, coefficients) {
        var fun = coefficients[0];
        var power = 1;
        var length = coefficients.length;
        for (ix = 1; ix < length; ix++) {
            power *= x;
            var coef = coefficients[ix];
            if (coef === 0) continue;
            fun += power * coef;
        }
        return fun;
    }


    ///Returns:  [] if no solutions
    ///          [ number ] if one solution
    ///          [ number, number ] if real solutions
    ///          [ [...], [...] ] if complex solutions
    ///
    ///Version history: similar to used in .../square/...
    ///                 /march18-98-bezier-threads-predelivey/js/paint-bubbles-and-threads.js
    function squarePolyRoot(aa, bb, cc) {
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
    }


    ///calculates integral from 0 to x of dx^3+ax^2+bx+c
    function polynomial(d, a, b, c, x) {
        return (((d/4*x + a/3) * x + b/2) * x + c) * x;
    }
})();
