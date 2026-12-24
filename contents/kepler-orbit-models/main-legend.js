(function () {
    var { ssF, ssD, stdMod, rg, } = window.b$l.apptree({ stdModExportList: {
        createsLegend, }, });
    return;


    function createsLegend() {
        ['claim', 'proof', 'corollary'].forEach(logic_phase => {
            ssF.createsLegendTable({
                logic_phase,
                rows: [[['time', 'Δt', deltaT]]],
                isMonospace: true,
            });
            //styled in subroots.css: its label is two characters, so it needs
            //less room than other data tables' labels
            rg['main-legend'][logic_phase].tableDom.classList.add('dt-legend');
        });
    }

    //Δt is blank while the orbit is unsolvable, since its times are
    //undefined then; the blank is a non-breaking space, since an empty
    //cell has no text to share the row's baseline, and the label would
    //shift to a baseline of its own
    function deltaT() {
        return ssD.solvable === false ? '&nbsp;' :
            (stdMod.calculateTimeBetweenQAndP()*2).toFixed(4);
    }
})();
