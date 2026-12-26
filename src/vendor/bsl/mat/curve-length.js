(function () {
    const sn = window.b$l.sn;
    const mat = sn('mat');
    const integral = sn('integral', mat);
    integral.curveLength = curveLength;

    const FIRST_INTERVALS_COUNT = 2**4;
    //memory use doubles with each doubling of the intervals
    const MAX_INTERVALS_COUNT = 2**19;
    const DEFAULT_ACCURACY = 1e-9;
    return;


    //Length of the curve fun: param |-> [x, y] between two parameter values.
    //Sums the chords between points on the curve, and keeps halving the
    //parameter intervals until that changes the sum by less than
    //calculationAccuracy.
    function curveLength({
        fun,
        curveStartParam,
        curveEndParam,
        calculationAccuracy, //0 means the default
    }) {
        const accuracy = calculationAccuracy || DEFAULT_ACCURACY;

        const step = (curveEndParam - curveStartParam) / FIRST_INTERVALS_COUNT;
        let params = [];
        for (let i = 0; i <= FIRST_INTERVALS_COUNT; i++) {
            params[i] = curveStartParam + step * i;
        }
        let points = params.map(param => fun(param));
        let length = chordsSum(points);

        while (params.length - 1 < MAX_INTERVALS_COUNT) {
            const finerParams = [params[0]];
            const finerPoints = [points[0]];
            for (let i = 1; i < params.length; i++) {
                const middle = (params[i-1] + params[i]) * 0.5;
                finerParams.push(middle, params[i]);
                finerPoints.push(fun(middle), points[i]);
            }
            params = finerParams;
            points = finerPoints;

            const previousLength = length;
            length = chordsSum(points);
            if (Math.abs(previousLength - length) < accuracy) break;
        }
        return length;
    }


    function chordsSum(points) {
        let sum = 0;
        for (let i = 1; i < points.length; i++) {
            const dx = points[i][0] - points[i-1][0];
            const dy = points[i][1] - points[i-1][1];
            sum += Math.sqrt(dx*dx + dy*dy);
        }
        return sum;
    }
})();
