(function () {
    var { ssD, stdMod, rg, toreg, } = window.b$l.apptree({
        stdModExportList: { init_model_parameters, }, });
    return;


    ///****************************************************
    /// model initiation
    ///****************************************************
    function init_model_parameters() {
        // S as configured in sconf.js, before any tab or drag moves it
        ssD.S_configuredPos = rg.S.pos.slice();

        stdMod.initiates_orbit8graph();

        //body moves backward on x,
        toreg('vt')('val', 1);

        rg.allLettersAreHidden = true;
    }
})();
