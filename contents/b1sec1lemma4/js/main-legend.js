(function () {
    var { ssF, stdMod, fapp } = window.b$l.apptree({
        stdModExportList: { createsLegend, }, });
    return;


    function createsLegend() {
        createsTable('claim');
        createsTable('proof');
        createsTable('corollary');
    }

    function createsTable(logic_phase) {
        //called once per phase, all on page load
        //console.log('createsLegend');

        ////********************************************************************
        ////legendScript-format:
        ////[topic, caption, JS-expression-of-value-in-local-JS-context]
        ////
        ////see: function makesCell({
        ////
        ////********************************************************************

        var rows = [
            [[
                'figuresRatio',
                'A𝑎𝑐E : P𝑝𝑟T',
                getMonotonic('rg.exact_ratio.value')
            ]],
            [[
                'parallelogramsRatio',
                'ratio of corresponding parallelograms, A𝑎𝑐E : P𝑝𝑟T',
                getMonotonic('rg.sum_ratio.value')
            ]],
        ];


        function getMonotonic(val) {
            return `
                fapp?.stdL2?.study?.areBothFiguresMonotonic() ?
                ${val} :
                "<span class='limit'>N/A<span>";
                `;
        }


        var rowsCount       = rows.length;
        var columnsCount   = rows[0].length;

        ssF.createsLegendTable({
            logic_phase,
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
            //called 12x when switching to tab with table, then 4x each time model moves
            //console.log('updates table');

            return ssF.makesValue({
                rowIx,
                columnIx,
                rows,
            })
        }
    }
    //=========================================
    // \\// creates logic_phase table
    //=========================================
})();
