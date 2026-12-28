(function () {
    var {
        ns, nspaste, sDomF, ssD, amode, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            amode2rgstate,
        },
    });

    ///diff and Euclid tangents are equal
    ssD["L-equal-d curveRotationAngle"] = {
        "angle": 0,
        "sin": 0,
        "cos": 1
    };

    return;


    function amode2rgstate() {
        var { logic_phase, aspect } = amode;

        sDomF.resetModelPos();

        //----------------------------------
        // //\\ common values
        //----------------------------------
        //idle?:
        ns.paste(rg.curveStart.pos, ssD.curveStartInitialPos);

        ns.paste(rg.curveEnd.pos, ssD.curveEndInitialPos);
        ssD.repoConf.customFunction = 0;
        rg.B.unrotatedParameterX = 1;
        //----------------------------------
        // \\// common values
        //----------------------------------

        nspaste(rg.B.pos, rg.B.originalPos);
        rg.B.unrotatedParameterX = rg.B.originalPos[0]; //what a misleading naming

        nspaste(rg.R.pos, rg.R.originalPos);
        nspaste(rg.D.pos, rg.D.originalPos);

        ns.paste(rg.curveStart.pos, [-0.2, 0]); //todm what is this?
        ns.paste(rg.curveEnd.pos, [ssD.curveEndInitialPos[0], 0]);

        [
            'arc-Ab',
            'area-rAb',
            'area-rAd',
            'area-rAcb'
        ].forEach(gname => { rg[gname].undisplay = logic_phase !== 'proof'; });

        rg['left-curve-AB'].undisplay = aspect === 'model';
        rg['A,DLeft'].undisplay = aspect === 'model';
        return '';
    }
})();
