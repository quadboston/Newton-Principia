//Bezier curves. Pivots are the points [x, y] that define a curve: it starts at
//the first, ends at the last, and bends towards the others. t is the place of
//a point on the curve, from 0 at the start to 1 at the end.
(function () {
    const { bezier, mat, } = window.b$l.nstree();
    Object.assign(bezier, {
        preparesOptimizedBezier,
        parT2point,
        bezier2lower,
        line2bezier,
        areaToYAxis,
    });
    return;


    //================================================
    // //\\ curves with any number of pivots
    //================================================
    //Prepares a curve for the calculation of many points. The number of pivots
    //minus 1 must be a power of 2. Returns:
    //  fun(t)                      the curve's point at t
    //  updatesPivot(pos, ix)       moves a pivot
    //  pivotsPos                   the pivots, which updatesPivot() changes
    //  ix2parameter                values of t at equal steps, one per pivot:
    //                              the places of the handles that the reader
    //                              drags, which are on the curve itself
    //  curvePivots2bezierPivots    [ix] = how far pivot ix must move for its
    //                              handle to move by 1
    function preparesOptimizedBezier(pivots) {
        const degree = pivots.length - 1;
        //binomial coefficients
        const binom = [1];
        for (let i = 1; i <= degree; i++) {
            binom[i] = binom[i-1] * (degree - i + 1) / i;
        }
        //The curve's point at t is the sum of terms[i] * tⁱ * (1-t)ⁿ⁻ⁱ,
        //where n is the degree.
        const terms = pivots.map((pivot, i) => mat.scaleV(binom[i], pivot));
        const ix2parameter = pivots.map((pivot, i) => i / degree);
        const curvePivots2bezierPivots = ix2parameter.map((t, i) =>
            1 / (binom[i] * t ** i * (1 - t) ** (degree - i)));
        return {
            fun, updatesPivot,
            pivotsPos: pivots, ix2parameter, curvePivots2bezierPivots,
        };


        //Takes out the larger of t and 1-t, to the power n, and sums the terms
        //by powers of the ratio of the two. The smallest terms come first,
        //which keeps the sum accurate.
        function fun(t) {
            const startsAtFirst = t > 0.5;
            const larger = startsAtFirst ? t : 1 - t;
            const ratio = (1 - larger) / larger;
            let x = 0;
            let y = 0;
            for (let i = 0; i <= degree; i++) {
                const term = terms[startsAtFirst ? i : degree - i];
                x = x * ratio + term[0];
                y = y * ratio + term[1];
            }
            let factor = larger;
            for (let power = 1; power < degree; power *= 2) {
                factor *= factor;
            }
            return [x * factor, y * factor];
        }

        function updatesPivot([x, y], ix) {
            pivots[ix][0] = x;
            pivots[ix][1] = y;
            terms[ix] = mat.scaleV(binom[ix], pivots[ix]);
        }
    }


    //Returns the curve's point at t, by de Casteljau's algorithm: it replaces
    //each two neighboring points with the one between them at t, until a
    //single point is left.
    function parT2point(t, pivots) {
        let points = pivots;
        while (points.length > 1) {
            points = points.slice(1).map((next, i) => pointBetween(points[i], next, t));
        }
        return points[0];
    }

    function pointBetween(A, B, t) {
        return mat.linearCombination(1 - t, A, t, B);
    }
    //================================================
    // \\// curves with any number of pivots
    //================================================


    //================================================
    // //\\ curves with three pivots
    //================================================
    //returns the pivots of the part of the curve from its start to t
    function bezier2lower(pivots, t) {
        const [A, B] = pivots;
        return [A, pointBetween(A, B, t), parT2point(t, pivots)];
    }


    //Returns t of each point where the curve crosses a line, in ascending
    //order. The line goes through a point in a direction, which is a vector.
    function line2bezier(point, direction, pivots) {
        const { a, b, c } = asPolynomial(pivots);
        const cross = v => v[0]*direction[1] - v[1]*direction[0];
        //a complex root is a pair of numbers, for which both comparisons fail
        return mat.quadraticRoots(cross(a), cross(b), cross(mat.subV(c, point)))
            .filter(t => t >= 0 && t <= 1)
            .sort((t1, t2) => t1 - t2);
    }


    //Returns the area between the y axis and the part of the curve from its
    //start to t: the integral of x dy, where dy = (2 a_y t + b_y) dt.
    function areaToYAxis(pivots, t) {
        const { a, b, c } = asPolynomial(pivots);
        return mat.integral.ofCubic(
            2*a[0]*a[1],
            a[0]*b[1] + 2*b[0]*a[1],
            b[0]*b[1] + 2*c[0]*a[1],
            c[0]*b[1],
            t,
        );
    }


    //returns vectors with which the curve's point at t is at² + bt + c
    function asPolynomial([A, B, C]) {
        return {
            a: [A[0] - 2*B[0] + C[0], A[1] - 2*B[1] + C[1]],
            b: [2 * (B[0] - A[0]), 2 * (B[1] - A[1])],
            c: A,
        };
    }
    //================================================
    // \\// curves with three pivots
    //================================================
})();
