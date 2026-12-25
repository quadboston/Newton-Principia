(function () {
    var {
        ssF, sconf
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    // the orbit counts as a circle when its eccentricity is below this
    const MAX_CIRCLE_ECCENTRICITY = 0.004;
    return;


    function createsLegend() {
        const rows = [
            [['e', 'eccentricity', eccentricity]],
            [['conic', 'conic', nameOfConic]],
        ];
        ssF.createsLegendTable({ logic_phase: 'proof', rows });
        ssF.createsLegendTable({ logic_phase: 'corollary', rows });
    }

    function eccentricity() {
        const e = sconf.orbitParameters.eccentricity;
        return e < MAX_CIRCLE_ECCENTRICITY ? 0 : e;
    }

    function nameOfConic() {
        const e = sconf.orbitParameters.eccentricity;
        if (e > 1.0001) return 'hyperbola';
        if (e < MAX_CIRCLE_ECCENTRICITY) return 'circle';
        if (e < 0.9999) return 'ellipse';
        return 'parabola';
    }
})();
