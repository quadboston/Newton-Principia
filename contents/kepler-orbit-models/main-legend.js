(function () {
    var { ssF, stdMod, rg, } = window.b$l.apptree({ stdModExportList: {
        createsLegend, }, });
    return;


    function createsLegend() {
        createsTable('claim');
        createsTable('proof');
        createsTable('corollary');
    }

    function createsTable(logic_phase) {
        ////**********************************************************************************
        ////legendScript-format:
        ////[topic, caption, JS-expression-of-value-in-local-JS-context]
        ////
        ////see: function makesCell({
        ////
        ////**********************************************************************************
        //Δt is blank while the orbit is unsolvable, since its times are
        //undefined then; the blank is a non-breaking space, since an empty
        //cell has no text to share the row's baseline, and the label would
        //shift to a baseline of its own
        var rows = [
            [['time<_>data-monospace', 'Δt',
                'ssD.solvable === false ? "&nbsp;" : ' +
                '(stdMod.calculateTimeBetweenQAndP()*2).toFixed(4)']]
        ];
        var rowsCount       = rows.length;
        var columnsCount   = rows[0].length;
        ssF.createsLegendTable({
            logic_phase,
            rowsCount,
            columnsCount,
            makesCellData,
            updatesCell,
        });
        //styled in subroots.css: its label is two characters, so it needs
        //less room than other data tables' labels
        rg['main-legend'][logic_phase].tableDom.classList.add('dt-legend');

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
