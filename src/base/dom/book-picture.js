(function () {
    const {
        fconf, sconf,
        fmethods,
        sDomF,
        stdMod, rg,
    } = window.b$l.apptree({
    });
    sDomF.detected_user_interaction_effect = detected_user_interaction_effect;
    fmethods.cre__medRootDetails = cre__medRootDetails;
    return;


    //Loads the book's picture. The app start waits for it, so an empty
    //picture is loaded where there is none.
    function cre__medRootDetails(bgImagesAreLoaded_cb) {
        const { imgRk } = stdMod;
        imgRk.dom$().onload = bgImagesAreLoaded_cb;
        imgRk.dom$
            .addClass('bsl-bg-image')
            .attr('draggable', 'false')
            .to(stdMod.simScene)
            .attr('src', imgRk.src);
    }


    //this makes effect of fading-out the original picture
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
})();
