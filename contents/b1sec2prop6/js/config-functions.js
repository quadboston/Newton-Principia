(function () {
    var { mat, rg, ssD, stdMod, sconf, } = window.b$l.apptree({ stdModExportList: {
            recreates_q2xy,
            bezierPivotsToCurvePivots,
            calculateMaxGraphValues, },
    });
    return;


    ///the graph's forces are divided by the largest actual force of the
    ///orbit on page load, so forces stay comparable as the orbit or S changes
    function calculateMaxGraphValues() {
        stdMod.rebuilds_orbit(true);
    }

    ///parameters are enclosed in closure for performance
    function recreates_q2xy() {
        //nothing todo stdMod.q2xy = bezio.fun;
        return;
    }

    ///bezier pivots to curve pivots
    function bezierPivotsToCurvePivots() {
        const bezio = ssD.bezio;
        bezio.pivotsPos.map((pos, ix) => {
            let cp = rg['curvePivots-' + ix];
            let posNew = bezio.fun(cp.q);
            cp.pos[0] = posNew[0];
            cp.pos[1] = posNew[1];
        });
    }
})();
