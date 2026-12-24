(function () {
    const sn	        = window.b$l.sn;
    const mat         = sn('mat');
    const integral    = sn('integral', mat);

    //todm: need a generic math module, put this
    //there:
    let p = 1;
    const powersOf2 = [p];
    for (let i = 1; i < 61; i++) {
        p *= 2;
        powersOf2[i] = p;
    }

    integral.curveLength = curveLength;
    return;


    ///for not more than 2^61 base points
    ///2^26 is a memory crash?
    function curveLength({
        fun,
        curveStartParam,
        curveEndParam,

        //optionals:
        funIsAVector,           //true for t |-> [x,y], false for y=f(x)
        calculationAccuracy,
        STARTING_EXPONENT_FOR_2,
        SAFETY_INTERACTIONS_LIM,
    }) {
        //value 10 gives limit = 2^10, possibly accuracy = 0.001
        //SAFETY_INTERACTIONS_LIM = 25; //experiment: 25 seems ~ 180 Meg, accuracy ~ 10^-11
        //SAFETY_INTERACTIONS_LIM = 23; //23 must be safe, 30 - danger
        SAFETY_INTERACTIONS_LIM = SAFETY_INTERACTIONS_LIM || 20;   //30 - danger

        calculationAccuracy     = calculationAccuracy        || 0.000000001;
        STARTING_EXPONENT_FOR_2 = STARTING_EXPONENT_FOR_2   || 4;


        const startExpo                = STARTING_EXPONENT_FOR_2;
        const basePointsCount     = powersOf2[startExpo];
        const basePoints              = [];
        const funPoints         = [];
        const startBasePoints   = basePoints[startExpo] = [];
        funPoints[startExpo]       = [];
        const currentStep         = (curveEndParam - curveStartParam) / basePointsCount;

        for (let it = 0; it <= basePointsCount; it++) {
            startBasePoints[it] = curveStartParam + currentStep * it;
            const tt              = startBasePoints[it];
            let funPoint        = fun(startBasePoints[it]);
            if (!funIsAVector) {
                funPoint = [tt, funPoint];
            }
            funPoints[startExpo][it] = funPoint;
        }
        let prevLen = calculates_curvePoints2chordsSum(funPoints[startExpo]);


        function calculates_curvePoints2chordsSum(curvePoints) {
            let lenSum = 0;
            const curPLen = curvePoints.length;
            for (let it = 1; it < curPLen; it++) {
                const prevP = curvePoints[it-1];
                const curP  = curvePoints[it];
                const dx    = curP[0]-prevP[0];
                const dy    = curP[1]-prevP[1];
                lenSum   += Math.sqrt(dx*dx + dy*dy);
            }
            return lenSum;
        }

        for (let expo = STARTING_EXPONENT_FOR_2 + 1;
             expo < SAFETY_INTERACTIONS_LIM; expo++
        ) {
            const prevPC              = powersOf2[expo-1];
            const prevBP              = basePoints[expo-1];
            const prevFP              = funPoints[expo-1];
            const currentBasePoints   = basePoints[expo] = [];
            const funP                = funPoints[expo] = [];

            for (let ip = 0; ip <= prevPC; ip++) {
                const it          = ip*2;
                funP[it] = prevFP[ip];
                const tLeft       = currentBasePoints[it] = prevBP[ip];
                const tRight      = prevBP[ip + 1];

                if (ip === prevPC) break;
                const tMiddle     = currentBasePoints[it + 1] =
                                  (tLeft + tRight) * 0.5;
                let funPoint    = fun(tMiddle);
                if (!funIsAVector) {
                    funPoint = [tMiddle, funPoint];
                }
                funP[it + 1] = funPoint;
            }
            const newLen = calculates_curvePoints2chordsSum(funP);

            const reachedAccuracy = Math.abs(prevLen - newLen);
            if (calculationAccuracy > reachedAccuracy) {
                return newLen;
            }
            prevLen = newLen;
        }

        //we did not reach preset accuracy, so do return
        //what we have:
        return prevLen;
    }
})();
