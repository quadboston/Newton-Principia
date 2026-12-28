(function () {
    const {
        ssF, mat, rg,
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    function createsLegend() {
        ssF.createsLegendTable({
            logic_phase: 'proof',
            rows: [[
                ['key-triangle', 'PR', () => lengthPR().toFixed(2)],
                ['key-triangle', 'PT', () => lengthPT().toFixed(2)],
                ['key-triangle', 'PR : PT', () => (lengthPR() / lengthPT()).toFixed(2)],
            ]],
        });
    }

    function lengthPR() {
        return mat.lengthOf(rg.P, rg.R);
    }

    function lengthPT() {
        //todm this is a patch: do use Pr/Pt
        return Math.abs(rg.T.value) < 1e-20 ? 1 : rg.T.value;
    }
})();
