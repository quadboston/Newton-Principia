(function () {
    const sn = window.b$l.sn;
    const mat = sn('mat');
    const integral = sn('integral', mat);
    mat.polynomialAt = polynomialAt;
    mat.quadraticRoots = quadraticRoots;
    integral.ofCubic = ofCubic;
    return;


    //value at x of the polynomial c₀ + c₁x + c₂x² + ...,
    //where coefficients = [c₀, c₁, c₂, ...]
    function polynomialAt(x, coefficients) {
        let sum = coefficients[0];
        let power = 1;
        for (let i = 1; i < coefficients.length; i++) {
            power *= x;
            if (coefficients[i] === 0) continue;
            sum += power * coefficients[i];
        }
        return sum;
    }


    //solves ax² + bx + c = 0; returns:
    //  []                      no solution
    //  [x]                     one solution, when a = 0
    //  [x1, x2]                two real solutions, equal if they coincide
    //  [[re, im], [re, -im]]   two complex solutions
    //  [1, 2, 3]               every x is a solution, when a = b = c = 0
    function quadraticRoots(a, b, c) {
        if (a === 0) {
            if (b === 0) {
                return c === 0 ? [1, 2, 3] : [];
            }
            return [-c/b];
        }
        const scale = 1 / (2*a);
        const center = -b * scale;
        const discriminant = b*b - 4*a*c;
        const offset = Math.sqrt(Math.abs(discriminant)) * scale;
        return discriminant < 0 ?
            [[center, offset], [center, -offset]] :
            [center + offset, center - offset];
    }


    //integral of ax³ + bx² + cx + d from 0 to x
    function ofCubic(a, b, c, d, x) {
        return (((a/4*x + b/3) * x + c/2) * x + d) * x;
    }
})();
