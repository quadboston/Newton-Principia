(function () {
const { sconf, nspaste, capture, ssF, ssD, } =
      window.b$l.apptree({});
    ssF.init_conf_addon = init_conf_addon;
    ssD.P2_topicColors_elected = topicColors_elected;
    return;


///====================================================
/// add ownself to umbrella-subapp init_conf
///====================================================
function init_conf_addon() {
    sconf.mediaBgImage = "../../b1sec2prop1/js/img/b1s2p1t1.png";

    // //\\ makes capture
    nspaste(capture, {
    "initial-state": {
    "slider_sltime": {
        "curtime": 5.0001 * sconf.initialTimieStep
    },
    "A": {
        "pos": [
            2.4846663769760875,
            -0.010267216433785486
        ]
    }
    },
    "t2corollary": {

    "detected_user_interaction_effect_DONE": true,
    "slider_sltime": {
        "curtime": 7.0001/4 * sconf.initialTimieStep
    },
            "rgslid_dt": {
            "val": sconf.initialTimieStep
    },
    "diagram-panner": {
        "achieved": {
            "achieved": [
                47,
                611
            ]
        }
    },
    "A": {
        "pos": [
            2.4846663769760875,
            -0.010267216433785486
        ]
    }
    },

    "__amode2rgstate": [
    [
        "!ssF.mediaModelInitialized || amode.logic_phase === 'scholium' || amode.logic_phase === 'claim'",
        {
            "captured": "initial-state",
        }
    ],

    [
        "amode.logic_phase === 'proof'",
        {
            "rg": {
                "rgslid_dt": { "val": sconf.initialTimieStep },
                "slider_sltime": {
                    "curtime": 3.2 //to capture dD, triangle SCD
                }
            }
        }
    ],

    [
        "( logic_phase === 'corollary' )",
        {
            "captured": "t2corollary",
        }
    ]
    ]
  });
}

function topicColors_elected(tpel) {
    const {
        proofColor,
        deviationColor,
        deviationAreaColor,
    } = tpel;
    return {
        "Cprime": deviationColor,  //Point C'
        "CCprime": deviationColor,  //Line C to C'
        "CPprime": proofColor,  //Line C to C''
        "cCprime": deviationColor,  //Line c to C'
        "BCprime": deviationColor,     //Line B to C'
        "SCprime": deviationColor,  //Line S C'

        // triangle SBC area description accelerated
        "SBCprime": deviationAreaColor,

        "Vprime": deviationColor,    //Point V'
        // force at B deviated toward V;        Line B to V'
        // area description accelerated
        "BVprime": deviationColor,
        // force vector at V displaced to V';   Line V to V'
        // area description accelerated
        "VVprime": deviationColor,
    };
}
})();
