(function () {
    var {
        ns, nspaste, capture,
        sDomF, ssD, sData,
        amode, rg,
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

    //this is Books origin, authentic N. drawing,
    //curveRotationAngle = 0,
    var ANGLE_AUTH = {
        "angle": 0,
        "sin": 0,
        "cos": 1
    };

    // B's starting position on the curve
    const B_PARAM_BOOK = 0.7745228215767634;

    // model origin in the picture; must match modorInPicX, modorInPicY
    // in sconf.js, which are not set yet when this module runs
    const MODEL_ORIGIN_IN_PIC = [140, 61];

    setCapture();
    return;


    function setCapture() {
        nspaste(capture,
        {
            "reset-to-origin": {
                    curveRotationAngle: Object.assign(ANGLE_AUTH),
                    "diagram-panner": {
                        "achieved": {
                            "achieved": MODEL_ORIGIN_IN_PIC
                        }
                    },
                    "B": {
                            "unrotatedParameterX": B_PARAM_BOOK
                    }
            },


            "L-equal-d": {
                    curveRotationAngle: Object.assign(ANGLE_EQUALS),
                    "B": {
                           "unrotatedParameterX": B_PARAM_BOOK
                    }
            },

            // location for text "approach each other"
            "true-convergence-1": {
                    "curveRotationAngle": ANGLE_EQUALS,
                    "B": {
                            "unrotatedParameterX": 0.5232929802797621
                    }
            },

            "meet": {
                    "curveRotationAngle": ANGLE_EQUALS,
                    "B": {
                            "unrotatedParameterX": 0.001
                    }
            },

        });
    }


    function amode2rgstate() {
        var { logic_phase } = amode;

        sDomF.resetModelPos();

        //----------------------------------
        // //\\ common values
        //----------------------------------

        //idle?:
        ns.paste(rg.curveStart.pos, ssD.curveStartInitialPos);

        ns.paste(rg.curveEnd.pos, ssD.curveEndInitialPos);
        rg.B.unrotatedParameterX = 1;
        //----------------------------------
        // \\// common values
        //----------------------------------

        sData['proof-pop-up'].dom$.css('display', 'none');

        return logic_phase === 'claim' ? 'L-equal-d' : 'reset-to-origin';
    }
})();
