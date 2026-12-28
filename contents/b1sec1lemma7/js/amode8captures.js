(function () {
    var {
        ns, nspaste, capture, nspaste, sDomF, ssD, amode, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            amode2rgstate,
        },
    });

    // curve rotation at which the differential and Euclid tangents are equal;
    // must match -rg.originalGapTangent.angle, which is not set yet when this
    // module runs
    const EQUAL_TANGENTS_ANGLE = 0.10204712145354884;

    ///diff and Euclid tangents are equal
    var ANGLE_EQUALS = ssD["L-equal-d curveRotationAngle"] = {
        "angle": EQUAL_TANGENTS_ANGLE,
        "sin": Math.sin(EQUAL_TANGENTS_ANGLE),
        "cos": Math.cos(EQUAL_TANGENTS_ANGLE),
    };

    // B's starting position on the curve
    const B_PARAM_BOOK = 0.7745228215767634;

    setCapture();
    return;


    function setCapture() {
        nspaste(capture,
        {
            "L-equal-d": {
                    curveRotationAngle: Object.assign(ANGLE_EQUALS),
                    "B": {
                           "unrotatedParameterX": B_PARAM_BOOK
                    }
            },

        });
    }


    function amode2rgstate(captured) {
        var { logic_phase, aspect, subessay } = amode;
        sDomF.resetModelPos();
        rg['arc-Ab'].undisplay    = logic_phase !== 'given';

        //idle?:
        ns.paste(rg.curveStart.pos, ssD.curveStartInitialPos);

        ns.paste(rg.curveEnd.pos, ssD.curveEndInitialPos);
        ssD.repoConf.customFunction = 0;
        rg.B.unrotatedParameterX = 1;
        //----------------------------------
        // \\// common values
        //----------------------------------

        if (logic_phase === 'corollary') {
            if (['cor-1', 'cor-2', 'cor-3'].includes(subessay)) {
                captured = "L-equal-d";
            }
        } else if (aspect !== 'model') {
            captured = "L-equal-d";

            ns.paste(rg.curveStart.pos, [-0.2, 0]);
            ns.paste(rg.curveEnd.pos, [ssD.curveEndInitialPos[0], 0]);

            if (logic_phase === 'proof') {
                rg['arc-Ab'].undisplay = false;
            }
        }

        nspaste(rg.B.pos, rg.B.originalPos);
        nspaste(rg.R.pos, rg.R.originalPos);
        nspaste(rg.D.pos, rg.D.originalPos);
        rg.B.unrotatedParameterX = rg.B.originalPos[0];

        return captured;
    }
})();
