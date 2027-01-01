(function () {
    var {
        ssF, rg,
    } = window.b$l.apptree({
        stdModExportList: {
            media_upcreate___part_of_medupcr_basic,
        },
    });
    return;


    //=========================================================
    // //\\ lemma custom addons
    //=========================================================
    function media_upcreate___part_of_medupcr_basic() {
        ssF.drawCurveAndArc();

        // keeps Acb from going above Ad
        if (rg.magnitude.value > 100) rg.magnitude.value = 100;
        ssF.drawMagnifiedArc();
    }
    //=========================================================
    // \\// lemma custom addons
    //=========================================================
})();
