// //\\// Matrix operations.
//        (c) 2017 Konstantin Kirillov. License MIT.


(function () {
    const mat = window.b$l.sn('mat');
    mat.MxV = MxV;
    mat.inverse2x2 = inverse2x2;
    return;


    //matrix times vector; a matrix is an array of rows
    function MxV(matrix, vector) {
        return matrix.map(row => {
            let sum = 0;
            for (let i = 0; i < vector.length; i++) {
                sum += row[i] * vector[i];
            }
            return sum;
        });
    }


    function inverse2x2([[a, b], [c, d]]) {
        let det = a*d - c*b;
        if (det === 0) {
            //there is no inverse; the huge determinant makes the result
            //nearly zero instead of infinite
            det = 1e+150;
        }
        return [
            [d/det, -b/det],
            [-c/det, a/det],
        ];
    }
})();
