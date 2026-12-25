(function () {
const { sconf, nspaste, capture, ssF, ssD, } =
      window.b$l.apptree({});
    ssF.setsProp2Settings = setsProp2Settings;
    ssD.prop2TopicColors = topicColors_elected;
    return;


///====================================================
/// add ownself to umbrella-subapp init_conf
///====================================================
function setsProp2Settings() {
    sconf.mediaBgImage = "../../b1sec2prop1/js/img/b1s2p1t1.png";

    // //\\ makes capture
    nspaste(capture, {
    "initial-state": {
    "timeSlider": {
        "value": 5.0001 * sconf.initialTimeStep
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
    "timeSlider": {
        "value": 7.0001/4 * sconf.initialTimeStep
    },
            "dtSlider": {
            "value": sconf.initialTimeStep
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
                "dtSlider": { "value": sconf.initialTimeStep },
                "timeSlider": {
                    "value": 3.2 //to capture dD, triangle SCD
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

function topicColors_elected(topicColors) {
    const {
        proofColor,
        deviationColor,
        deviationAreaColor,
    } = topicColors;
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
