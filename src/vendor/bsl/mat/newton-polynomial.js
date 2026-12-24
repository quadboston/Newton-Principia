(function () {
    const ns	    = window.b$l;
    const mat     = ns.sn('mat');

    mat.calculate_divided_differences = calculate_divided_differences;
    return;


    ///constructs Newton's polynomial
    function calculate_divided_differences(
        pointsXY, //array function y(x) points in format: [ [x1,y1], [x2,y2], ... ]
    ) {
        const n = pointsXY.length;

        //Newton's divided differences indexed by levels:
        //  j = level,
        //  F[ j ][ i ]=[ x, dd ] = [ xj, dij ]
        //  initial level =
        //  F[0    ][i    ]=[ xi, yi ]
        const F = [];
        //created for performance speed
            const z = [pointsXY[0][0]];
            const P = [pointsXY[0][1]];
        F[0] = pointsXY.concat([]);

        ///constructs levels-above-initial interactively
        for (let level = 1; level < n; level++) {
            const [Ftop_arr, xx, PP] = Flow_2_Ftop(F[level-1]);
            F[level]  = Ftop_arr;
            z[level]  = xx;
            P[level]  = PP;
        }
        // **api-outputs---divided-diff
        return { calculate_polynomial, derivativeAtZero };


        function Flow_2_Ftop(Flow) {
            const Ftop = [];
            const m1 = Flow.length-1;
            for (let i = 0; i < m1; i++) {
                const F2 = Flow[i+1];
                const F1 = Flow[i];

                const x2 = F2[0];
                const x1 = F[0][i][0];
                const dif = x2-x1;
                const dd = (F2[1] - F1[1]) / dif;
                //x2 = x[i+j+1],
                //dd = (d[j][i+1]-d[j][i]) / (x[i+j+1]-x[i]),
                //where j is a low-level;
                Ftop[i] = [x2, dd];
            }
            return [Ftop, Ftop[0][0], Ftop[0][1],];
        }

        //calculates Newton's polynomial at point x:
        // f : x |-> p(x), p(x) in |R
        function calculate_polynomial(x) {
            const nn      = n;
            const zz      = z;
            const PP      = P;
            let poly    = P[0];
            let factors = 1;
            for (let i = 1; i < nn; i++) {
                factors *= (x - zz[i-1]);
                poly += PP[i]*factors;
            }
            return poly;
        }
        ///calculates_derivative_at_point_zero
        function derivativeAtZero() {
            let der = 0;
            const n = F.length; //polynomial's degree
            const xProduct = [1];       //index is level
            const reversalsSum = [1];   //index is level
            const unitDegree = [-1];   //index is level
            ///loops via polynomial's derivative members
            for (let i = 1; i < n; i++) {
                //calculates common arrays:
                xProduct[i]     = xProduct[i-1] * F[0][i-1][0];
                reversalsSum[i] = reversalsSum[i-1] + (1/F[0][i-1][0]);
                unitDegree[i] = -unitDegree[i-1];
                //calculates member's contribution:
                der += F[i][0][1] * xProduct[i] * reversalsSum[i] * unitDegree[i];
            }
            return der;
        }
    }
})();
