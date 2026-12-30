(function () {
    var {
        eachprop, nspaste, fapp, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            captureAState_generic,
        },
    });
    return;


    function captureAState_generic() {
        var clone = {};
        eachprop(rg, (rgX, kname) => {
            if (typeof rgX !== 'function' &&
                kname !== 'main-legend' &&               //todm ?bug
                kname !== 'rgId'
            ) {
                nspaste(clone, { [kname]: rgX });
            }
        });
        fapp.captureState(clone);
    }
})();
