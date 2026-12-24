(function () {
    var {
        ssF, stdMod
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    function createsLegend() {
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
            [['e', 'eccentricity', 'op.eccentricity']],
            [['conic', 'conic', getEqn()]],
        ];

        function getEqn() {
            return `
                let e = op.eccentricity;

                if(e > 1.0001) 'hyperbola'
				else if(e < 0.004) 'circle'
                else if(e < 0.9999) 'ellipse'
                else 'parabola'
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

        function reportEccentricityAs0WhenNearlyCircle() {
            // threshold should match getEqn()
            rows[0][0][2] = op.eccentricity < 0.004 ?
                 0 : 'op.eccentricity';
        }

        function makesCellData({ rowIx, columnIx, }) {
            //called 4x on page load, once per "cluster"
            //console.log('makesCellData');
            return ssF.makesCell({
                rowIx,
                columnIx,
                rows,
            })
        }

        function updatesCell({ rowIx, columnIx, }) {
            //called 4x when switching to tab with table
            //console.log('updates table');

            reportEccentricityAs0WhenNearlyCircle();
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
