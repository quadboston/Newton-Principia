(function () {
    var {
        sn, mat,
    } = window.b$l.nstree();
    var integral = sn('integral', mat);

    integral.polynomial = polynomial;
    return;


    ///calculates integral from 0 to x of dx^3+ax^2+bx+c
    function polynomial(d, a, b, c, x) {
        return (((d/4*x + a/3) * x + b/2) * x + c) * x;
    }
})();
