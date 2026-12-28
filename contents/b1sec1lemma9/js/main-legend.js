(function () {
    const {
        ssF, ssD,
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    function createsLegend() {
        const claim = [
            [['ABDPerACE', '△ABD : △ACE', ratioOfAreas]],
            [['AD2PerAE2', 'AD² : AE²', ratioOfSquares]],
        ];
        const proof = [
            [
                ['ABDPerACE', '△ABD : △ACE', ratioOfAreas],
                ['AbdPerAce', '△Abd : △Ace', ratioOfProofAreas],
            ],
            [
                ['AD2PerAE2', 'AD² : AE²', ratioOfSquares],
                ['Ad2PerAe2', 'Ad² : Ae²', ratioOfSquares],
            ],
        ];
        ssF.createsLegendTable({ logic_phase: 'claim', rows: claim });
        ssF.createsLegendTable({ logic_phase: 'proof', rows: proof });
    }

    function ratioOfAreas() {
        const areas = ssD.calculatedAreas;
        return areas.AFD.total / areas.AGE.total;
    }

    function ratioOfProofAreas() {
        const areas = ssD.calculatedAreas;
        return areas.Afd.total / areas.Age.total;
    }

    //AD : AE and Ad : Ae are the same ratio
    function ratioOfSquares() {
        return ssD.claimRatio ** 2;
    }
})();
