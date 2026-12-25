(function () {
    var { ssF, amode, mat, rg, } = window.b$l.apptree({ stdModExportList: {
        createsLegend, }, });
    return;


    function createsLegend() {
        const Qv = () => mat.lengthOf(rg.Q, rg.v);
        const Pv = () => mat.lengthOf(rg.P, rg.v);
        const Qv2 = () => mat.squaredDistance(rg.Q, rg.v);
        ssF.createsLegendTable({
            logic_phase: 'claim',
            isVisible: () => amode.subessay === 'latus-rectum-parabola',
            isMonospace: true,
            rows: [
                [
                    ['dtime', 'Qv', () => Qv().toFixed(2)],
                    ['dtime', 'Qv²', () => Qv2().toFixed(2)],
                ],
                [
                    ['dtime', 'Pv', () => Pv().toFixed(2)],
                    ['dtime', 'Qv²/Pv', () => (Qv2() / Pv()).toFixed(2)],
                ],
            ],
        });
    }
})();
