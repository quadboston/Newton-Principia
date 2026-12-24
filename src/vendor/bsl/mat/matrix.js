// //\\// Simple matrix operations.
//        (c) 2017 Konstantin Kirillov. License MIT.
//        Origin taken from: /var/www/html/bids/done/SMALL/ww/calibrator/now/vendor/btb/matrix.js. Nov. 2014.


(function (window) {
    const ns      = window.b$l;
    const mat     = ns.mat         = ns.mat         || {};


    ///	calculates: c = a x v;
    ///	input:		aa is a matrix m x n, vv has lenght n;
    mat.MxV = function (aa, vv) {
        const mm	= aa.length;
        const nn	= vv.length;

        const res	= [];
        for (let yy = 0; yy < mm; yy++) {
            const arow = aa[yy];
            let sum = 0;
            for (let zz = 0; zz < nn; zz++) {
                sum += arow[zz] * vv[zz];
            }
            res[yy] = sum;
        }
        return res;
    };


    ///returns aa + bb
    mat.addV = function (aa, bb) {
        const nn	= aa.length;
        const cc	= [];
        for (let xx = 0; xx < nn; xx++) {
            cc[xx] = aa[xx] + bb[xx];
        }
        return cc;
    };

    ///returns aa - bb
    mat.subV = function (aa, bb) {
        const nn	= aa.length;
        const cc	= [];
        for (let xx = 0; xx < nn; xx++) {
            cc[xx] = aa[xx] - bb[xx];
        }
        return cc;
    };


    ///returns A * aa
    //A is a scalar
    //aa is a vector
    mat.scaleV = function (A, aa) {
        const nn	= aa.length;
        const cc	= [];
        for (let xx = 0; xx < nn; xx++) {
            cc[xx] = A *  aa[xx];
        }
        return cc;
    };


    ///	calculates inverse for 2x2 matrix
    ///	input:		aa is a matrix
    mat.inverse2x2 = function (aa) {
        const a = aa[0][0];
        const b = aa[0][1];
        const c = aa[1][0];
        const d = aa[1][1];
        let det = a*d - c*b;
        if (det === 0) {
            //clumsy way to handle this,
            det = 1e+150;
            //alternative way is to provide message,
        }
        //builds inverse matrix
        const A = d/det;
        const B = -b/det;
        const C = -c/det;
        const D = a/det;
        return [[A, B], [C, D]];
    };
})(window);
