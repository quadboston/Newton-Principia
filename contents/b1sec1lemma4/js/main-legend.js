(function () {
    var { ssF, rg, fapp } = window.b$l.apptree({
        stdModExportList: { createsLegend, }, });
    return;


    function createsLegend() {
        ['claim', 'proof', 'corollary'].forEach(logic_phase => {
            ssF.createsLegendTable({
                logic_phase,
                rows: [
                    [[
                        'figuresRatio',
                        'A𝑎𝑐E : P𝑝𝑟T',
                        ifMonotonic(() => rg.exact_ratio.value),
                    ]],
                    [[
                        'parallelogramsRatio',
                        'ratio of corresponding parallelograms, A𝑎𝑐E : P𝑝𝑟T',
                        ifMonotonic(() => rg.sum_ratio.value),
                    ]],
                ],
            });
        });
    }

    function ifMonotonic(value) {
        return () => fapp?.stdL2?.study?.areBothFiguresMonotonic() ?
            value() :
            "<span class='limit'>N/A</span>";
    }
})();
