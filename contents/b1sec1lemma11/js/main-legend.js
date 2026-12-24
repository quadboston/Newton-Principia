(function () {
    var {
        ssF, stdMod, topicColors_repo
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    function createsLegend() {
        createsTable('claim');
        createsTable('proof');
        createsTable('corollary');
    }

    function createsTable(logic_phase) {
        const {
            given,
            proof
        } = topicColors_repo;

        //--------------------------
        // //\\ data source scenario
        //--------------------------
        ////legendScript-format: 'topic,caption,JS-expression-of-value-in-local-JS-context'

        var rows = [
            [['BD-bd', `<span style="color:rgb(${given})">BD</span> : <span style="color:rgb(${proof})">bd</span>`, 'rg.BD.abs/rg.bd.abs']],
            [['AB2-Ab2', `<span style="color:rgb(${given})">AB²</span> : <span style="color:rgb(${proof})">Ab²</span>`, 'rg.AB.abs2/rg.Ab.abs2']],
            [[
                'ratio',
                `(<span style="color:rgb(${given})">BD</span> : <span style="color:rgb(${proof})">bd</span>) : (<span style="color:rgb(${given})">AB²</span> : <span style="color:rgb(${proof})">Ab²</span>)`,
                '(rg.BD.abs/rg.bd.abs) / (rg.AB.abs2/rg.Ab.abs2)'
            ]]
        ];

        var rowsCount       = rows.length;
        var columnsCount   = rows[0].length;
        //--------------------------
        // \\// data source scenario
        //--------------------------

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
