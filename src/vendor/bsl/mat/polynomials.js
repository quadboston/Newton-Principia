(function () {
    const mat     = window.b$l.sn('mat');
    const integral    = window.b$l.sn('integral', mat);

    mat.polynomialAt = polynomialAt;
    mat.quadraticRoots = quadraticRoots;
    integral.ofCubic = ofCubic;
    return;


    ///Calculates polynomial.
    ///Loops from low-coefficients to high which gives inaccurate accuracy for long polynomials.
    function polynomialAt(x, coefficients) {
        let fun = coefficients[0];
        let power = 1;
        const length = coefficients.length;
        for (let ix = 1; ix < length; ix++) {
            power *= x;
            const coef = coefficients[ix];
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
    function quadraticRoots(aa, bb, cc) {
        if (aa === 0) {
            if (bb === 0) {
                return cc === 0 ? [1, 2, 3] : [];
            } else {
                return [-cc/bb];
            }
        } else {
            const scale = 1 / (2 * aa);
            const center = -bb * scale;
            let discr = bb*bb - 4*aa*cc;
            const complex = discr < 0;
            if (complex) {
                discr = -discr;
            }
            const main = Math.sqrt(discr) * scale;
            return complex ?
                [[center, main], [center, -main]] :
                [center+main, center-main];
        }
    }


    ///calculates integral from 0 to x of dx^3+ax^2+bx+c
    function ofCubic(d, a, b, c, x) {
        return (((d/4*x + a/3) * x + b/2) * x + c) * x;
    }
})();
