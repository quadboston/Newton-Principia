/*
    table logical structure:
        logical rows built up on clusters,
        clusters are logical cells,
        clusters have set of visual cells,
        visual cells which go to visual-row
*/

(function () {
    var {
        ns, $$, sDomF, stdMod, toreg, rg,
        //used in the pages' value expressions
        mat, fapp, sconf, ssD,
    } = window.b$l.apptree({
        ssFExportList: {
            createLogic_phaseLegend,
            updatesLegendTablesDisplay,
            dataSourceParsed1__2__makesBodyCluster,
            dataSourceParsed1__2__updatesDataInCell,
        },
    });
    return;


    // shows or hides each legend table by its tableVisibilityCondition;
    // the resize pass calls this before it measures the legend, so a
    // hidden table takes no space
    function updatesLegendTablesDisplay() {
        Object.values(ns.haz(rg, 'main-legend') || {}).forEach(rgTeoTab => {
            if (rgTeoTab && typeof rgTeoTab.updatesTableDisplay === 'function') {
                rgTeoTab.updatesTableDisplay();
            }
        });
    }


    //=========================================
    // //\\ creates logic_phase table
    //      does one time work of html creation
    //=========================================
    function createLogic_phaseLegend({
        logic_phase,
        rowsCount,
        clustersCount,
        tableVisibilityCondition,
        makesBodyCluster,
        updatesDataInCell,
    }) {
        // called once per table on page load (all tables, not just one first shown)
        toreg('main-legend')
            (logic_phase,     {
                                upcreate_mainLegend,
                            }
            );
        var rgTeoTab = rg['main-legend'][logic_phase];
        var tb;
        var domModel$ = {
            body$: [],
        };

        createsTablePlaceholder();
        creates_body_rows();
        updatesTableDisplay();

        rgTeoTab.tableDom = tb;
        rgTeoTab.updatesTableDisplay = updatesTableDisplay;
        return;


        ///====================
        /// creates GUI table
        ///====================
        function createsTablePlaceholder() {
            tb = $$
                .c('table')
                .to(stdMod.legendRoot$)
                .cls('main-legend ' + logic_phase)

                //removes set of .main-legend.]logic_phase[ {
                .css('border-collapse', 'collapse')
                ()
                ;
        }

        function creates_body_rows() {
            //================================================
            // //\\ creates rows below captions-row
            //================================================
            for (var rowIx = 0; rowIx < rowsCount; rowIx++) {
                var row = $$.c('tr').to(tb)();
                var rowRack = domModel$.body$[rowIx] = [];
                ///================================================
                /// creates cells for given row
                ///================================================
                for (var clusterIx = 0; clusterIx < clustersCount; clusterIx++) {
                    var clusterPars = makesBodyCluster({
                        rowIx,
                        clusterIx,
                    });
                    rowRack[clusterIx] = makesClusterCells({ row, ...clusterPars });
                }
            }
            //================================================
            // \\// creates rows below captions-row
            //================================================
        }


        //=========================================
        //
        //=========================================
        ///Makes:  magnitude's cluster in table,
        ///Effect: represents magnitude in html-table-row in
        ///        form "clusterKey = mvalue",
        ///Input:  clusterKey = magnitude name
        function makesClusterCells({
                row,
                clusterKey,     //tp-aware
                tpCssName,      //unfilteredYetCapsTopic-with-additional-tokens
                clusterCaption,
        }) {
            tpCssName = sDomF.toCssIdentifier(tpCssName || clusterKey);
            tpCssName = tpCssName.replace(/<_>/g, ' ');
            var dataMonospace = tpCssName.indexOf('data-monospace') > -1;
            if (dataMonospace) {
                tpCssName = tpCssName.replace(/(\s+data-monospace)/, '');
            }
            var cells$ = [];
            //========================================================
            // //\\ cell = value title
            //========================================================
            var c$ = $$.c('td')
               .html(clusterCaption)
               .addClass('tostroke tocolor tobold tp-' + tpCssName)
               .to(row);
            cells$.push(c$);
            //========================================================
            // \\// cell = value title
            //========================================================


            //========================================================
            // //\\ cell = value placeholder
            //      , cell of data,
            //========================================================
            var valuePlaceholder$ = $$.c('td')
               .cls('value')
               .cls('tostroke tocolor tobold tp-'+tpCssName + (dataMonospace ? ' monospace' : ''))
               .css('padding-right', '4px')
               .css('padding-left', '0px')
               .to(row);
            cells$.push(valuePlaceholder$);
            //========================================================
            // \\// cell = value placeholder
            //========================================================

            return cells$;
        }

        //=========================================
        // //\\ updates values during simulation
        //      can be called from slider and from
        //      other places
        //      ************************************
        //      todom: change name to update_legend,
        //             this thing does not create
        //             anything
        //      ************************************
        //=========================================
        function upcreate_mainLegend() {
            // called 3x when should only be called once
            for (var rowIx = 0; rowIx < rowsCount; rowIx++) {
                for (var clusterIx = 0; clusterIx < clustersCount; clusterIx++) {
                    var { clusterCellIx, htmlbody, } = updatesDataInCell({ rowIx, clusterIx, });
                    domModel$.body$[rowIx][clusterIx][clusterCellIx].html(htmlbody);
                }
            }
            updatesTableDisplay();
        }
        //=========================================
        // \\// updates values during simulation
        //=========================================


        ///================================================
        /// hides/shows whole table; uses display so a hidden
        /// table takes no space; the resize pass calls this
        /// (via updatesLegendTablesDisplay) before measuring
        /// the legend, so the measurement follows the table
        ///================================================
        function updatesTableDisplay() {
            if (tableVisibilityCondition) {
                // '' leaves display to CSS, which hides tables
                // of other logic phases
                tb.style.display = tableVisibilityCondition() ? '' : 'none';
            }
        }
    }


    /*
        in caption, '_' is replaced with ' ',
        in expession, "<_>" will be replaced as " "
        in caption and in expression, "<>" will be replaced as ","
    */
    function dataSourceParsed1__2__makesBodyCluster({
        rowIx,
        clusterIx,
        legendScriptParsed,
    }) {
        var ds              = legendScriptParsed[rowIx][clusterIx];
        //c cc( ds );
        var indices         = '' + clusterIx;
        rowIx && (indices += clusterIx+rowIx);
        var id              = rowIx + '-' + clusterIx + '-cell';
        //unfilteredYetCapsTopic-with-additional-tokens
        //tpCssName         = ds[0] + ' ' + id,
        var tpCssName       = ds[0];
        tpCssName           = tpCssName && tpCssName.replace(/<>/g, ',');
        let clusterCaption  = (ds[1].replace(/_/g, ' ') || ' ').replace(/<>/g, ',');

        return {
            tpCssName,
            clusterKey: id,
            clusterCaption,
        };
    }

    function dataSourceParsed1__2__updatesDataInCell({
        rowIx,
        clusterIx,
        legendScriptParsed,
    }) {
        var clusterCellIx = 1;

        var ds      = legendScriptParsed[rowIx][clusterIx];
        //var res     = ds[2] ? eval( ds[2] ) : '';
        var res     = eval(ds[2]);
        res         = typeof res === 'number' ? res.toFixed(3) : (res || '');
        res         = res.replace(/<_>/g, ' ').replace(/<>/g, ',');
        htmlbody = res;
        return { clusterCellIx, htmlbody, };
    }
})();
