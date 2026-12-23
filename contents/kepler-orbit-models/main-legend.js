(function () {
    var { ssF, stdMod, rg, } = window.b$l.apptree({ stdModExportList: {
        create_digital_legend, }, });
    return;


    function create_digital_legend() {
        create_digital_legend_for_logic_phase('claim');
        create_digital_legend_for_logic_phase('proof');
        create_digital_legend_for_logic_phase('corollary');
    }

    function create_digital_legend_for_logic_phase(logic_phase) {
        ////**********************************************************************************
        ////legendScript-format:
        ////[topic, caption, JS-expression-of-value-in-local-JS-context]
        ////
        ////see: function dataSourceParsed1__2__makesBodyCluster({
        ////
        ////**********************************************************************************
        //Δt is blank while the orbit is unsolvable, since its times are
        //undefined then; the blank is a non-breaking space, since an empty
        //cell has no text to share the row's baseline, and the label would
        //shift to a baseline of its own
        var legendScriptParsed = [
            [['time<_>data-monospace', 'Δt',
                'ssD.solvable === false ? "&nbsp;" : ' +
                '(stdMod.calculateTimeBetweenQAndP()*2).toFixed(4)']]
        ];
        var rowsCount       = legendScriptParsed.length;
        var clustersCount   = legendScriptParsed[0].length;
        ssF.createLogic_phaseLegend({
            tableCaption: 'Δt',
            noTableTitle: true,
            stdMod_given: stdMod,
            logic_phase,
            rowsCount,
            clustersCount,
            makesBodyCluster,
            updatesDataInCell,
        });
        //styled in subroots.css: its label is two characters, so it needs
        //less room than other data tables' labels
        rg['main-legend'][logic_phase].tableDom.classList.add('dt-legend');

        function makesBodyCluster({ rowIx, clusterIx, }) {
            return ssF.dataSourceParsed1__2__makesBodyCluster({
                rowIx,
                clusterIx,
                legendScriptParsed,
            })
        }

        function updatesDataInCell({ rowIx, clusterIx, }) {
            return ssF.dataSourceParsed1__2__updatesDataInCell({
                rowIx,
                clusterIx,
                legendScriptParsed,
            })
        }
    }
})();
