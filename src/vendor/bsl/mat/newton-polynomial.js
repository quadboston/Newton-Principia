(function () {
    const mat = window.b$l.sn('mat');
    mat.newtonPolynomial = newtonPolynomial;
    return;


    //Builds the polynomial whose graph passes through all the points, by
    //Newton's divided differences.  For points [[x₀, y₀], [x₁, y₁], ...]
    //the polynomial is
    //  c₀ + c₁(x - x₀) + c₂(x - x₀)(x - x₁) + ...
    function newtonPolynomial(points) {
        const xs = points.map(point => point[0]);
        const coefficients = [points[0][1]];

        //Each pass replaces the differences with those of the next order:
        //  order 0:  the values yᵢ
        //  order k:  (differenceᵢ₊₁ - differenceᵢ) / (xᵢ₊ₖ - xᵢ)
        //The first difference of each order is that order's coefficient.
        let differences = points.map(point => point[1]);
        for (let order = 1; order < points.length; order++) {
            const nextDifferences = [];
            for (let i = 0; i < points.length - order; i++) {
                nextDifferences[i] = (differences[i+1] - differences[i]) /
                                     (xs[i+order] - xs[i]);
            }
            differences = nextDifferences;
            coefficients[order] = differences[0];
        }
        return { valueAt, derivativeAtZero };


        function valueAt(x) {
            let sum = coefficients[0];
            let product = 1; //(x - x₀)(x - x₁)...
            for (let i = 1; i < coefficients.length; i++) {
                product *= x - xs[i-1];
                sum += coefficients[i] * product;
            }
            return sum;
        }


        //At x = 0, the derivative of (x - x₀)(x - x₁)...(x - xₖ) is
        //  ±(x₀x₁...xₖ)(1/x₀ + 1/x₁ + ... + 1/xₖ),
        //with + for an odd number of factors.
        //todo: reciprocalsSum must start from 0 to match this formula, so
        //the result is somewhat off
        function derivativeAtZero() {
            let derivative = 0;
            let product = 1;
            let reciprocalsSum = 1;
            let sign = -1;
            for (let i = 1; i < coefficients.length; i++) {
                product *= xs[i-1];
                reciprocalsSum += 1/xs[i-1];
                sign = -sign;
                derivative += coefficients[i] * product * reciprocalsSum * sign;
            }
            return derivative;
        }
    }
})();
