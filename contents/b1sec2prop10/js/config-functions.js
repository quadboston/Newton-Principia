(function () {
    var { stdMod, sconf, } = window.b$l.apptree({ stdModExportList: {
        recreates_q2xy,
        calculateMaxGraphValues,
    }, });
    return;


    ///parameters are enclosed in closure for performance
    function recreates_q2xy() {
        var center  = sconf.diagramOrigin;
        const A     = sconf.ellipseA;
        const B     = sconf.ellipseB;
        const fi0   = sconf.orbit_q_start;
        stdMod.q2xy = q2xy;
        stdMod.forceCoefficient = forceCoefficient;
        return;

        function q2xy(q) {
            q += fi0;
            return [
                A * Math.cos(q) + center[0],
                B * Math.sin(q) + center[1],
            ];
        }

        //c in the force c/(SY²·PV); this c makes the force r in every
        //ellipse, so all of them have the same period, as in cor. 2
        function forceCoefficient() {
            return 2 * B * B * A * A;
        }
    }


    function calculateMaxGraphValues() {
        //No adjustments needed, just calculate maximum forces.
        stdMod.rebuilds_orbit(true);
    }
})();
