(function () {
    var {
        globalCss, ssF,
    } = window.b$l.apptree({
        ssFExportList: {
            frags__2__dom_css_mjax_tpanchors,
        },
    });

    return;


    ///this function needs application-model-view already created;
    ///as of this version, it is executed only once
    ///
    ///called from main.js::bgImagesAreLoaded()...
    ///
    function frags__2__dom_css_mjax_tpanchors() {
        //***********************************************************
        //contains //Frag. step I.
        ssF.exegs__2__dom_indexedLinks_indexedTopics();
        //***********************************************************

        //***********************************************************
        //Frag. step Ib. Colors.
        ssF.lowtpid__2__glocss8anchorRack();
        ///Frag. step II. Norm. and anchor-texts and
        ///Frag. step III. Html and global-css-visib-of-active-category.
        ssF.exegs__2__tpAn8dom8css8mjax();
        //***********************************************************

        //***********************************************************
        // styles
        //-----------------------------------------------------------

        ///Frag. step IV. Text anchors.
        var { styleAnchors, nextTplinks } = ssF.topics_anchor_css();

        ///Frag. step V. Unhighlighted global CSS.
        ssF.v2_topics_2_unhighCss();
        ///Frag. step VI. Highlighted global CSS.
        ssF.v2_tplinks_2_highlightCss(nextTplinks);
        //inserts tp-highlight-machinery css into html-document
        globalCss.update(styleAnchors, 'style8afrag8media8anchors-anchors');
        //***********************************************************
    }
})();
