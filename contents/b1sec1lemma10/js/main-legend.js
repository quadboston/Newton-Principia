(function () {
    const {
        ssF, ssD, sconf,
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    function createsLegend() {
        const claim = [
            [['ABDPerACE', 'ABD : ACE', ratioOfAreas]],
            [['AD2PerAE2', 'AD² : AE²', ratioOfSquares]],
        ];
        const proof = [
            [
                ['ABD', 'ABD', () => scaledArea('AFD')],
                ['ABDPerACE', 'ABD : ACE', ratioOfAreas],
            ],
            [
                ['ACE', 'ACE', () => scaledArea('AGE')],
                ['AD2PerAE2', 'AD² : AE²', ratioOfSquares],
            ],
        ];
        ssF.createsLegendTable({ logic_phase: 'claim', rows: claim });
        ssF.createsLegendTable({ logic_phase: 'proof', rows: proof });
    }

    function scaledArea(name) {
        const scale = sconf.LEGEND_NUMERICAL_SCALE ** 2;
        return (scale * ssD.calculatedAreas[name].total).toFixed(4);
    }

    function ratioOfAreas() {
        const areas = ssD.calculatedAreas;
        return areas.AFD.total / areas.AGE.total;
    }

    function ratioOfSquares() {
        return ssD.claimRatio ** 2;
    }
})();
