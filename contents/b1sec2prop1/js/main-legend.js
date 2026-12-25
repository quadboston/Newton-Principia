(function () {
    var {
        $$, sDomF, stdMod, rg, toreg,
    } = window.b$l.apptree({
        stdModExportList: {
            updatesLegend,
            createsLegend,
        },
    });
    var clustersToUpdate = {};
    var clustersToUpdate_claim = {};
    var clustersToUpdate_corollary = {};
    return;


    ///this function is called from common-application-library,
    ///from full-app/dom/...
    function createsLegend() {
        var mlegend = toreg('main-legend')();
        createTables(mlegend);
    }

    //=========================================
    // //\\ updates values during simulation
    //      at this lemma, it is called from
    //      slider;
    //=========================================
    function updatesLegend() {
        var wwc = clustersToUpdate_corollary;
        var stepIx = rg.stepIx.value;

        // for corollary 1:
        var speed = rg.speeds.vect[stepIx-1];
        if (speed) {
            var vx = speed[0].toFixed(3);
            var vy = speed[1].toFixed(3);
            var velocity = Math.sqrt(vx*vx + vy*vy).toFixed(3);
        }
        wwc.speed.innerHTML = velocity;
        let perpendicular = rg.P.p.abs;
        wwc.SP.innerHTML = perpendicular.toFixed(3);
        wwc.vp.innerHTML = (perpendicular*velocity).toFixed(2);
    }
    //=========================================
    // \\// updates values during simulation
    //=========================================
    function createTables(mlegend) {
        mlegend.tb = mlegend.tb || {};
        var tb = mlegend.tb.proof = $$
            .create('table')
            .addClass('main-legend proof')
            .to(stdMod.legendRoot$)
            ();

        var row = $$.create('tr')
            .addClass('tostroke')
            .to(tb)();

        //-----------------------------------------------------
        // //\\ corollary 1
        //-----------------------------------------------------
        var tbc = mlegend.tb.corollary = $$
            .create('table')
            .addClass('main-legend corollary')
            .to(stdMod.legendRoot$)
            ();

        var row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        makeCl(row, 'speed', 'velocity', 'corollary');
        var row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        makeCl(row, 'SP', 'perpendicular', 'corollary');
        var row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        var row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        makeCl(row, 'vp', 'velocity × perpendicular', 'corollary');
        //-----------------------------------------------------
        // \\// corollary 1
        //=====================================================
    }

    //=========================================
    //
    //=========================================
    ///Makes:  magnitude's cluster in table,
    ///Effect: represents magnitude in html-table-row in
    ///        form "mname = mvalue",
    ///Input:  mname = magnitude name, just an ID of a cell and
    ///        tip for the css-class
    function makeCl(row, mname, mcaption, table_logic_phase) {
        var cssName = sDomF.toCssIdentifier(mname);

        if (mcaption !== ']no caption[') {
            var c$ = $$.create('td')
                       .html(mcaption || mname)
                       .addClass('tostroke tocolor tobold tp-' + cssName)
                       .to(row);
        }

        var c$ = $$.create('td')
                   .addClass('value')
                   .addClass('tostroke tocolor tobold tp-'+cssName)
                   .to(row);
        switch (table_logic_phase) {
            case 'claim':
                clustersToUpdate_claim[mname] = c$();
                break;
            case 'corollary':
                clustersToUpdate_corollary[mname] = c$();
                break;
            default:
                clustersToUpdate[mname] = c$();
                break;
        }
        return c$;
    }
})();
