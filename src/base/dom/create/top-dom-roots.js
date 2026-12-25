(function () {
    var {
        $$,
        fapp, fconf, wrkwin, sDomN, sDomF,
        stdMod, rg, sconf,
    } = window.b$l.apptree({
    });

    sDomF.detected_user_interaction_effect = detected_user_interaction_effect;
    sDomF.creates_mainWorkspace_domRoots = creates_mainWorkspace_domRoots;
    return;


    function creates_mainWorkspace_domRoots() {
        //==============================================================
        // //\\ essay and media panes
        //==============================================================
        sDomN.essaionsRoot$ = $$.create('div')
            .addClass('bsl-text-widget leftside-menuholder')
            .to(fapp.fappRoot$);
        //: creates media superroot
        sDomN.simSScene$ = $$.create('div')
            .addClass('bsl-sim-superscene')
            .to(fapp.fappRoot$);
        //==============================================================
        // \\// essay and media panes
        //==============================================================

        sDomF.build_menu_top_leafs_placeholders();
        wrkwin.createsDivider();
    }


    //===================================================================
    // //\\ this makes effect of fading-out
    //      the original picture
    //===================================================================
    function detected_user_interaction_effect(doShowDiagram) {
        doesShowDiagram(doShowDiagram);
        if (typeof fconf.timeToShowOriginalDiagram_effective === 'number' &&
            fconf.timeToShowOriginalDiagram_effective > 0 && doShowDiagram) {
            setTimeout(
                () => {
                    doesShowDiagram(false);
                },
                fconf.timeToShowOriginalDiagram_effective
            );
        }
    }
    function doesShowDiagram(doShowDiagram) {
        rg.detected_user_interaction_effect_DONE = !doShowDiagram;
        // with the study lab enabled, the book's diagram stays visible
        // for comparing the model with it
        if (doShowDiagram || !sconf.enableStudylab) {
            stdMod.imgRk.dom$
               [doShowDiagram ? 'removeClass' : 'addClass']('in-study');
        }
        rg.allLettersAreHidden = doShowDiagram;
    }
    //===================================================================
    // \\// this makes effect of fading-out
    //===================================================================
})();
