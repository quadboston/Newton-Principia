(function () {
    var { ssF, amode, } = window.b$l.apptree({ stdModExportList: {
        createsLegend, }, });
    return;


    function createsLegend() {
        var rows = [
            [['dtime<_>data-monospace', 'Qv', 'mat.lengthOf(rg.Q, rg.v).toFixed(2)'],
                ['dtime<_>data-monospace', 'Qv²', 'mat.squaredDistance(rg.Q, rg.v).toFixed(2)']],
            [['dtime<_>data-monospace', 'Pv', 'mat.lengthOf(rg.P, rg.v).toFixed(2)'],
                ['dtime<_>data-monospace', 'Qv²/Pv', '(mat.squaredDistance(rg.Q, rg.v) / mat.lengthOf(rg.P, rg.v)).toFixed(2)']]
        ];
        var rowsCount       = rows.length;
        var columnsCount   = rows[0].length;
        ssF.createsLegendTable({
            logic_phase: 'claim',
            isVisible: () => amode.subessay === 'latus-rectum-parabola',
            rowsCount,
            columnsCount,
            makesCellData,
            updatesCell,
        });

        function makesCellData({ rowIx, columnIx, }) {
            return ssF.makesCell({
                rowIx,
                columnIx,
                rows,
            })
        }

        function updatesCell({ rowIx, columnIx, }) {
            return ssF.makesValue({
                rowIx,
                columnIx,
                rows,
            })
        }
    }
})();
