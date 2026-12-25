(function () {
    const {
        $$, sDomF, stdMod, rg, toreg,
    } = window.b$l.apptree({
        stdModExportList: {
            updatesLegend,
            createsLegend,
        },
    });
    const clustersToUpdate_corollary = {};
    return;


    ///this function is called from common-application-library,
    ///from full-app/dom/...
    function createsLegend() {
        const mlegend = toreg('main-legend')();
        createTables(mlegend);
    }

    //=========================================
    // //\\ updates values during simulation
    //      at this lemma, it is called from
    //      slider;
    //=========================================
    function updatesLegend() {
        const wwc = clustersToUpdate_corollary;
        const stepIx = rg.stepIx.value;

        // for corollary 1:
        const speed = rg.speeds.vect[stepIx-1];
        let velocity;
        if (speed) {
            const vx = speed[0].toFixed(3);
            const vy = speed[1].toFixed(3);
            velocity = Math.sqrt(vx*vx + vy*vy).toFixed(3);
        }
        wwc.speed.innerHTML = velocity;
        const perpendicular = rg.P.p.abs;
        wwc.SP.innerHTML = perpendicular.toFixed(3);
        wwc.vp.innerHTML = (perpendicular*velocity).toFixed(2);
    }
    //=========================================
    // \\// updates values during simulation
    //=========================================
    function createTables(mlegend) {
        mlegend.tb = mlegend.tb || {};
        //-----------------------------------------------------
        // //\\ corollary 1
        //-----------------------------------------------------
        const tbc = mlegend.tb.corollary = $$
            .create('table')
            .addClass('main-legend corollary')
            .to(stdMod.legendRoot$)
            ();

        let row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        makeCl(row, 'speed', 'velocity');
        row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        makeCl(row, 'SP', 'perpendicular');
        row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        row = $$.create('tr')
            .addClass('tostroke')
            .to(tbc)();
        makeCl(row, 'vp', 'velocity × perpendicular');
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
    function makeCl(row, mname, mcaption) {
        const cssName = sDomF.toCssIdentifier(mname);

        $$.create('td')
          .html(mcaption)
          .addClass('tostroke tocolor tobold tp-' + cssName)
          .to(row);

        const c$ = $$.create('td')
                   .addClass('value')
                   .addClass('tostroke tocolor tobold tp-'+cssName)
                   .to(row);
        clustersToUpdate_corollary[mname] = c$();
    }
})();
