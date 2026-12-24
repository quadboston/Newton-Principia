/*
    table logical structure:
        logical rows built up on clusters,
        clusters are logical cells,
        clusters have set of visual cells,
        visual cells which go to visual-row
*/

(function () {
    const {
        ns, $$, sDomF, stdMod, toreg, rg,
        //used in the pages' value expressions
        mat, fapp, sconf, ssD,
    } = window.b$l.apptree({
        ssFExportList: {
            createsLegendTable,
            updatesLegendTablesDisplay,
            makesCell,
            makesValue,
        },
    });
    return;


    // shows or hides each legend table by its isVisible;
    // the resize pass calls this before it measures the legend, so a
    // hidden table takes no space
    function updatesLegendTablesDisplay() {
        Object.values(ns.haz(rg, 'main-legend') || {}).forEach(table => {
            if (table && typeof table.updatesTableDisplay === 'function') {
                table.updatesTableDisplay();
            }
        });
    }


    //=========================================
    // //\\ creates logic_phase table
    //      does one time work of html creation
    //=========================================
    function createsLegendTable({
        logic_phase,
        rowsCount,
        columnsCount,
        isVisible,
        makesCellData,
        updatesCell,
    }) {
        // called once per table on page load (all tables, not just one first shown)
        toreg('main-legend')
            (logic_phase,     {
                                updatesLegend,
                            }
            );
        const table = rg['main-legend'][logic_phase];
        let tb;
        const domModel$ = {
            body$: [],
        };

        createsTablePlaceholder();
        creates_body_rows();
        updatesTableDisplay();

        table.tableDom = tb;
        table.updatesTableDisplay = updatesTableDisplay;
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
            for (let rowIx = 0; rowIx < rowsCount; rowIx++) {
                const row = $$.c('tr').to(tb)();
                const rowRack = domModel$.body$[rowIx] = [];
                ///================================================
                /// creates cells for given row
                ///================================================
                for (let columnIx = 0; columnIx < columnsCount; columnIx++) {
                    const cellData = makesCellData({
                        rowIx,
                        columnIx,
                    });
                    rowRack[columnIx] = createsCell({ row, ...cellData });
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
        ///        form "cellId = mvalue",
        ///Input:  cellId = magnitude name
        function createsCell({
                row,
                cellId,     //tp-aware
                topicId,      //unfilteredYetCapsTopic-with-additional-tokens
                caption,
        }) {
            topicId = sDomF.toCssIdentifier(topicId || cellId);
            topicId = topicId.replace(/<_>/g, ' ');
            const isMonospace = topicId.indexOf('data-monospace') > -1;
            if (isMonospace) {
                topicId = topicId.replace(/(\s+data-monospace)/, '');
            }
            const cells$ = [];
            //========================================================
            // //\\ cell = value title
            //========================================================
            const c$ = $$.c('td')
               .html(caption)
               .addClass('tostroke tocolor tobold tp-' + topicId)
               .to(row);
            cells$.push(c$);
            //========================================================
            // \\// cell = value title
            //========================================================


            //========================================================
            // //\\ cell = value placeholder
            //      , cell of data,
            //========================================================
            const value$ = $$.c('td')
               .cls('value')
               .cls('tostroke tocolor tobold tp-'+topicId + (isMonospace ? ' monospace' : ''))
               .css('padding-right', '4px')
               .css('padding-left', '0px')
               .to(row);
            cells$.push(value$);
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
        function updatesLegend() {
            // called 3x when should only be called once
            for (let rowIx = 0; rowIx < rowsCount; rowIx++) {
                for (let columnIx = 0; columnIx < columnsCount; columnIx++) {
                    const { tdIx, html, } = updatesCell({ rowIx, columnIx, });
                    domModel$.body$[rowIx][columnIx][tdIx].html(html);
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
            if (isVisible) {
                // '' leaves display to CSS, which hides tables
                // of other logic phases
                tb.style.display = isVisible() ? '' : 'none';
            }
        }
    }


    /*
        in caption, '_' is replaced with ' ',
        in expession, "<_>" will be replaced as " "
        in caption and in expression, "<>" will be replaced as ","
    */
    function makesCell({
        rowIx,
        columnIx,
        rows,
    }) {
        const ds              = rows[rowIx][columnIx];
        //c cc( ds );
        let indices         = '' + columnIx;
        rowIx && (indices += columnIx+rowIx);
        const id              = rowIx + '-' + columnIx + '-cell';
        //unfilteredYetCapsTopic-with-additional-tokens
        //topicId         = ds[0] + ' ' + id,
        let topicId       = ds[0];
        topicId           = topicId && topicId.replace(/<>/g, ',');
        const caption  = (ds[1].replace(/_/g, ' ') || ' ').replace(/<>/g, ',');

        return {
            topicId,
            cellId: id,
            caption,
        };
    }

    function makesValue({
        rowIx,
        columnIx,
        rows,
    }) {
        const tdIx = 1;

        const ds      = rows[rowIx][columnIx];
        let res     = eval(ds[2]);
        res         = typeof res === 'number' ? res.toFixed(3) : (res || '');
        res         = res.replace(/<_>/g, ' ').replace(/<>/g, ',');
        return { tdIx, html: res, };
    }
})();
