(function () {
    var {
        nspaste, eachprop, has, haz,
        fapp, sapp, sconf, ssF, ssD, rg, sDomF,
        stdMod, amode,
    } = window.b$l.apptree({
        setModule,
        ssFExportList: {
            in_subessay_launch____amode2lemma,
            captureAState_generic,
        },
    });
    return;


    ///===================================================================
    /// app-mode to lemma states and actions,
    ///     runs only in three? categories of click events and
    ///     after init_model_parameters in start-diagram.js,
    ///     more comments are in: ver/excluded/code-overview/init-params-tips.txt
    ///===================================================================
    function in_subessay_launch____amode2lemma(amodel2app_8_extraWork,) {
        // called once on page load from start-diagram.js
        // called again on tab switch from tabs.js

        var { logic_phase, aspect, subessay } = amode;
        // //\\ patch. works for
        //      hiding/unhiding optional svg-elements
        //no other tokens allowed in class attribute for this
        //element, they will be erased by this statement:
        //this element is (non comfortably) made holding only
        //class for visibility:
        stdMod.svgScene$().setAttribute('class', 'bsl--svgscene ' +
            'logic_phase--' + logic_phase + ' ' +
            'aspect--' + aspect + ' ' +
            'subessay--' + subessay
        );
        // \\// patch. works for

        var captured = null;
        ///------------------------------------------------------------------
        /// //\\ takes conditions scripted at the bottom of professor-script,
        ///      loops via these conditions and executes them,
        ///         context is a closure of running function:
        ///             { logic_phase, aspect, subessay ...
        ///
        ///      "__amode2rgstate" can come from JS-module
        ///------------------------------------------------------------------
        ssD.__amode2rgstate.forEach((cblock) => {
            ///aka: "true", or "( logic_phase === 'claim' || ...
            var cond = cblock[0];
            if (eval(cond)) {
                var instr = cblock[1];
                ///latter "captured" in array overrides previous "captured"
                captured = haz(instr, "captured") || captured;

                ///core of condition: sets registry immediately
                nspaste(rg, haz(instr, "rg") || {});
            }
        });
        ///------------------------------------------------------------------
        /// \\// takes conditions scripted at the bottom of professor-script,
        ///------------------------------------------------------------------

        ///enables or disables conditional drag point if preset in sconf.js,
        eachprop(rg, (shape) => {
            if (has(shape, 'conditionalDrag')) {
                let dohide = true;
                //options which do activate drag
                'logic_phase aspect subessay'

                .split(' ').forEach(
                    aname => {
                    //https://javascript.info/regexp-introduction
                    //can be \-\-(\S*)(?:$|\s)/g
                    const RE = new RegExp('\\b' + aname + '\\-\\-(\\S*)\\b', 'g');
                    let matches = shape.conditionalDrag.matchAll(RE);
                    for (const match of matches) {
                        if (amode[aname] === match[1]) {
                            dohide = false;
                        }
                    }
                })
                rg[shape.rgId].hideD8Dpoint = dohide;
            }
        });

        if (haz(ssF, 'amode2rgstate')) {
            //appar. can do this
            //ssF.amode2rgstate();
            //and remove " captured " fully
            captured = ssF.amode2rgstate(captured);
        }

        // every tab starts with the book's diagram behind the model
        if (stdMod.bookPicture.hasImage) {
            sDomF.showBookPicture();
        } else {
            // without the book's diagram there is nothing for interaction
            // to reveal, so letters show from the start
            rg.isModelRevealed = true;
        }

        //reminder: captured here is the last satisfied captured,
        //the last after recent loop via code fragements above
        stdMod.astate_2_rg8model(captured && ssD.capture[captured]);

        if (!amodel2app_8_extraWork) return;
        //patch-function,
        //todom: must be ported to normal app-launch-subessay scenario
        stdMod.subessayLaunch_definedInLemma_after_model_upcreate?.();
    }


    function setModule() {
        sapp.init_astate2sapp = init_astate2sapp;
    }

    ///inits effective or empty astate_2_.... functions
    function init_astate2sapp() {
        ///and we add astate_2_rg8model8media to study model ...
        stdMod.astate_2_rg8model8media  = astate_2_rg8model8media;
        stdMod.astate_2_rg8model        = astate_2_rg8model;
        return;

        ///seems wrong approach, should be model upcreate
        function astate_2_rg8model8media(astate4rg,) {
            astate_2_rg8model(astate4rg);
            stdMod.media_upcreate?.(); //todm swap to ...generic
        }

        ///poor name, should be capture_2_rg8modelUpcreate
        ///possibly has nothing to do with amode toggler:
        function astate_2_rg8model(astate) {
            if (astate) {
                nspaste(rg, astate);
                delete rg.subessay; //should not be there

                ///patch: changes non-rg property: media center:
                ///todm: legalize;
                var mcenter = haz(astate, 'diagram-panner');
                if (mcenter) {
                    var mcenterA = haz(mcenter, 'achieved');
                    if (mcenterA) {
                        var mcenterAA = haz(mcenterA, 'achieved');
                        if (mcenterAA) {
                            sconf.modorInPicX = mcenterAA[0];
                            sconf.modorInPicY = mcenterAA[1];
                        }
                    }
                }
                var subessay = haz(astate, 'subessay');
                if (subessay) {
                    amode.subessay = subessay;
                }
            }
            stdMod.model_upcreate?.();
        }
    }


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
