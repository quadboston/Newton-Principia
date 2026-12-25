// The table of corollary 1: the velocity is inversely as the perpendicular
// from S to the tangent, so their product stays the same. Proposition 2 has
// no table.
(function () {
    const {
        $$, sDomF, mat, amode, fconf, stdMod, rg, toreg,
    } = window.b$l.apptree({ stdModExportList: { createsLegend, updatesLegend } });
    const valueCells = {};
    let table;
    return;


    // called by the shared code when the page loads
    function createsLegend() {
        const legend = toreg('main-legend');
        if (fconf.sappId === 'b1sec2prop2') return;
        table = $$.create('table')
            .addClass('main-legend corollary')
            .to(stdMod.legendRoot$)();
        createsRow('speed', 'velocity');
        createsRow('SP', 'perpendicular');
        createsRow('vp', 'velocity × perpendicular');
        // the page layout calls this before it makes room for the table
        legend('corollary', { updatesTableDisplay: updateTableDisplay });
        updateTableDisplay();
    }

    // topicId: the topic with which the row is highlighted
    function createsRow(topicId, caption) {
        const row = $$.create('tr').addClass('tostroke').to(table)();
        const cssClass = 'tostroke tocolor tobold tp-' + sDomF.toCssIdentifier(topicId);
        $$.create('td').html(caption).addClass(cssClass).to(row);
        valueCells[topicId] = $$.create('td').addClass('value ' + cssClass).to(row)();
    }

    function updatesLegend() {
        if (!table) return;
        const [vx, vy] = rg.solution.speeds[rg.stepsDone - 1].map(v => v.toFixed(3));
        const velocity = Math.sqrt(vx * vx + vy * vy).toFixed(3);
        const perpendicular = mat.p1_to_p2(rg.S.pos, rg.P.pos).abs;
        valueCells.speed.innerHTML = velocity;
        valueCells.SP.innerHTML = perpendicular.toFixed(3);
        valueCells.vp.innerHTML = (perpendicular * velocity).toFixed(2);
        updateTableDisplay();
    }

    function updateTableDisplay() {
        const isShown = amode.logic_phase === 'corollary' && amode.subessay === 'cor-1';
        table.style.display = isShown ? 'table' : 'none';
    }
})();
