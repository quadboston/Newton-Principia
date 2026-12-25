(function () {
    const { nspaste, capture, sconf, } =
        window.b$l.apptree({ ssFExportList: {
            makesProfessorsCaptureFootnotes,
        } });
        Object.assign(sconf, {
            initialTimieStep: 0.75,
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
                    0.2618140190615299 / sconf.initialTimieStep,
                    0.9651183447758357 / sconf.initialTimieStep
                ]
            ]
        };
        return;


///sets captured states of the simulator,
///used in by-click-actions in text,
///jsobject has indices of this these actions,
function makesProfessorsCaptureFootnotes() {
    nspaste(capture, {
        "1-0": {
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
            "speeds": speedVector,
            "A": positionA,

            "slider_sltime": {
                "curtime": 1.01  * sconf.initialTimieStep
            },
        },

        "1-1": {
            "slider_sltime": {
                "curtime": 1.26 * sconf.initialTimieStep
            },
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
        },
        "1-2": {
            "slider_sltime": {
                "curtime": 1.51 * sconf.initialTimieStep
            },
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
        },
        "1-3": {
            "slider_sltime": {
                "curtime": 1.751 * sconf.initialTimieStep
            },
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
        },
        "1-C": {
            "slider_sltime": {
                "curtime": 3.01 * sconf.initialTimieStep
            },
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
        },
        "1-D": {
            "slider_sltime": {
                "curtime": 4.01 * sconf.initialTimieStep
            },
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
        },
        "1-E": {
            "slider_sltime": {
                "curtime": 5.01 * sconf.initialTimieStep
            },
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
        },
        "more-triangles": {
            "speeds": {
                "vect": [
                    [
                        0.15653007129470273/sconf.initialTimieStep,
                        0.9876731933086345/sconf.initialTimieStep
                    ]
                ]
            },
            "slider_sltime": {
                "curtime":
                    sconf.numberOfManyBases * sconf.timeStepOfManyBases,
            },
            "rgslid_dt": {
                "val": sconf.timeStepOfManyBases
            },
        },
        ///see also __amode2rgstate,
        ///the very first generic statement
        "initial-state": {
            "A": positionA,
            "slider_sltime": {
                "curtime": 5.01 * sconf.initialTimieStep
            },
            "rgslid_dt": {
                "val": sconf.initialTimieStep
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
                "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
            "slider_sltime": {
                "curtime": 3.00,
            },

            "A": positionA,
            //---------------------------
            // //\\ perpendicular
            //---------------------------
            "SP": {
                //normal step=stepIx4=23
                "decStart": 1, "decEnd": 1111111111111
            },
            "TP": {
                //normal step=stepIx4=23
                "decStart": 1, "decEnd": 1111111111111
            },
            "P": {
                "decStart": 1, "decEnd": 1111111111111
            },
            "T": {
                "decStart": 1, "decEnd": 1111111111111
            },
            //---------------------------
            // \\// perpendicular
            //---------------------------
        },
        "corollary-2": {
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
            "speeds": speedVector,
            "slider_sltime": {
                "curtime": 2.9897076114077104 * sconf.initialTimieStep
            },
            "A": positionA,
        },
        "corollary-4": {
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
            "AC": {
                //stepIx4=23
                "decStart": 10, "decEnd": 111111111111,
            },
            "DF": {
                "decStart": 21, "decEnd": 111111111111,
            },
            "BU": {
                "decStart": 10, "decEnd": 111111111111,
            },
            "EW": {
                "decStart": 21, "decEnd": 111111111111,
            },
            "slider_sltime": {
                "curtime": 5.3 * sconf.initialTimieStep,
            },
            "speeds": speedVector,
            "A": positionA,
        },

        "corollary-3": {
            "rgslid_dt": {
                "val": sconf.initialTimieStep
            },
            "speeds": speedVector,
            "slider_sltime": {
                "curtime": 5.1 * sconf.initialTimieStep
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
                            //normal step=stepIx4=23
                            "decStart": 10, "decEnd": 1
                        },
                        "DF": {
                            "decStart": 10, "decEnd": 1
                        },
                        //saggitas
                        "BU": {
                            "decStart": 10, "decEnd": 1
                        },
                        "EW": {
                            "decStart": 10, "decEnd": 1
                        },

                        //---------------------------
                        // //\\ perpendicular
                        //---------------------------
                        "SP": {
                            //normal step=stepIx4=23
                            "decStart": 10, "decEnd": 1
                        },
                        "TP": {
                            //normal step=stepIx4=23
                            "decStart": 10, "decEnd": 1
                        },
                        "P": {
                            //normal step=stepIx4=23
                            "decStart": 10, "decEnd": 1
                        },
                        "T": {
                            //normal step=stepIx4=23
                            "decStart": 10, "decEnd": 1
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
                            "decEnd": 11111111
                        },
                        "ABCV": {
                            "decEnd": 11111111
                        },
                        "DEFZ": {
                            "decEnd": 11111111
                        },
                    }
                }
            ],
            [
                "( subessay !== 'cor-2' && subessay !== 'cor-3' && subessay !== 'cor-4' )",
                {
                    "rg": {
                        "Z": {
                            "decEnd": 1
                        },
                        "ABCV": {
                            "decEnd": 1
                        },
                        "DEFZ": {
                            "decEnd": 1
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
