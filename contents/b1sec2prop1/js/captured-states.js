(function () {
    const { nspaste, capture, sconf, } =
        window.b$l.apptree({ ssFExportList: {
            setsProp1CapturedStates,
        } });
        Object.assign(sconf, {
            initialTimeStep: 0.75,
        });
        const positionA = {
            "pos": [
                2.4846663769760875,
                -0.010267216433785486
            ]
        };
        const speedVector = {
            "vect": [
                [
                    0.2618140190615299 / sconf.initialTimeStep,
                    0.9651183447758357 / sconf.initialTimeStep
                ]
            ]
        };
        return;


///sets captured states of the simulator,
///used in by-click-actions in text,
///jsobject has indices of this these actions,
function setsProp1CapturedStates() {
    nspaste(capture, {
        "1-0": {
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
            "speeds": speedVector,
            "A": positionA,

            "timeSlider": {
                "value": 1.01  * sconf.initialTimeStep
            },
        },

        "1-1": {
            "timeSlider": {
                "value": 1.26 * sconf.initialTimeStep
            },
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
        },
        "1-2": {
            "timeSlider": {
                "value": 1.51 * sconf.initialTimeStep
            },
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
        },
        "1-3": {
            "timeSlider": {
                "value": 1.751 * sconf.initialTimeStep
            },
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
        },
        "1-C": {
            "timeSlider": {
                "value": 3.01 * sconf.initialTimeStep
            },
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
        },
        "1-D": {
            "timeSlider": {
                "value": 4.01 * sconf.initialTimeStep
            },
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
        },
        "1-E": {
            "timeSlider": {
                "value": 5.01 * sconf.initialTimeStep
            },
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
        },
        "more-triangles": {
            "speeds": {
                "vect": [
                    [
                        0.15653007129470273/sconf.initialTimeStep,
                        0.9876731933086345/sconf.initialTimeStep
                    ]
                ]
            },
            "timeSlider": {
                "value":
                    sconf.manyTrianglesCount * sconf.manyTrianglesTimeStep,
            },
            "dtSlider": {
                "value": sconf.manyTrianglesTimeStep
            },
        },
        ///see also __amode2rgstate,
        ///the very first generic statement
        "initial-state": {
            "A": positionA,
            "timeSlider": {
                "value": 5.01 * sconf.initialTimeStep
            },
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
            "speeds": speedVector,
        },

        "corollary-1": {
            "diagram-panner": {
                "achieved": {
                    "achieved": [
                        47,
                        611
                    ]
                }
            },
                "dtSlider": {
                "value": sconf.initialTimeStep
            },
            "timeSlider": {
                "value": 3.00,
            },

            "A": positionA,
            //---------------------------
            // //\\ perpendicular
            //---------------------------
            "SP": {
                //normal step=quartersDone=23
                "showsFrom": 1, "showsUntil": 1111111111111
            },
            "TP": {
                //normal step=quartersDone=23
                "showsFrom": 1, "showsUntil": 1111111111111
            },
            "P": {
                "showsFrom": 1, "showsUntil": 1111111111111
            },
            "T": {
                "showsFrom": 1, "showsUntil": 1111111111111
            },
            //---------------------------
            // \\// perpendicular
            //---------------------------
        },
        "corollary-2": {
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
            "speeds": speedVector,
            "timeSlider": {
                "value": 2.9897076114077104 * sconf.initialTimeStep
            },
            "A": positionA,
        },
        "corollary-4": {
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
            "AC": {
                //quartersDone=23
                "showsFrom": 10, "showsUntil": 111111111111,
            },
            "DF": {
                "showsFrom": 21, "showsUntil": 111111111111,
            },
            "BU": {
                "showsFrom": 10, "showsUntil": 111111111111,
            },
            "EW": {
                "showsFrom": 21, "showsUntil": 111111111111,
            },
            "timeSlider": {
                "value": 5.3 * sconf.initialTimeStep,
            },
            "speeds": speedVector,
            "A": positionA,
        },

        "corollary-3": {
            "dtSlider": {
                "value": sconf.initialTimeStep
            },
            "speeds": speedVector,
            "timeSlider": {
                "value": 5.1 * sconf.initialTimeStep
            },
            "A": positionA,
        },

        "__amode2rgstate": [
            [
                "true",
                {
                    //this clears up state for all lemmas and all subessays,
                    //every time, even when capture-by-capture-toggler-in-text
                    //is clicked,
                    //this block does its job:
                    rg: {
                        "AC": {
                            //normal step=quartersDone=23
                            "showsFrom": 10, "showsUntil": 1
                        },
                        "DF": {
                            "showsFrom": 10, "showsUntil": 1
                        },
                        //saggitas
                        "BU": {
                            "showsFrom": 10, "showsUntil": 1
                        },
                        "EW": {
                            "showsFrom": 10, "showsUntil": 1
                        },

                        //---------------------------
                        // //\\ perpendicular
                        //---------------------------
                        "SP": {
                            //normal step=quartersDone=23
                            "showsFrom": 10, "showsUntil": 1
                        },
                        "TP": {
                            //normal step=quartersDone=23
                            "showsFrom": 10, "showsUntil": 1
                        },
                        "P": {
                            //normal step=quartersDone=23
                            "showsFrom": 10, "showsUntil": 1
                        },
                        "T": {
                            //normal step=quartersDone=23
                            "showsFrom": 10, "showsUntil": 1
                        },
                        //---------------------------
                        // \\// perpendicular
                        //---------------------------
                    }
                }
            ],
            [
                "( logic_phase === 'proof' )",
                {
                    "captured": "1-0",
                }
            ],

            [
                "( logic_phase === 'claim' )",
                {
                    "captured": "initial-state",
                }
            ],

            [
                "( logic_phase === 'corollary' )",
                {
                    "captured": "initial-state",
                }
            ],
            [
                "( subessay === 'cor-1' )",
                {
                    "captured": "corollary-1",
                }
            ],
            [
                "( subessay === 'cor-2' )",
                {
                    "captured": "corollary-2",
                }
            ],
            [
                "( subessay === 'cor-3' )",
                {
                    "captured": "corollary-3",
                }
            ],
            [
                "( subessay === 'cor-4' )",
                {
                    //we set here condisions of cor4, but saggita will
                    //depend on time which is good for cor2
                    "captured": "corollary-4",
                }
            ],

            //---------------------------
            // //\\ redundant points
            //---------------------------
            [
                "( subessay === 'cor-2' || subessay === 'cor-3' || subessay === 'cor-4' )",
                {
                    "rg": {
                        "Z": {
                            "showsUntil": 11111111
                        },
                        "ABCV": {
                            "showsUntil": 11111111
                        },
                        "DEFZ": {
                            "showsUntil": 11111111
                        },
                    }
                }
            ],
            [
                "( subessay !== 'cor-2' && subessay !== 'cor-3' && subessay !== 'cor-4' )",
                {
                    "rg": {
                        "Z": {
                            "showsUntil": 1
                        },
                        "ABCV": {
                            "showsUntil": 1
                        },
                        "DEFZ": {
                            "showsUntil": 1
                        },
                    }
                }
            ],
            //---------------------------
            // \\// redundant points
            //---------------------------
        ]
    });
}
})();
