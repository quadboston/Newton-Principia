(function () {
    const { ns, haff, wrkwin, fconf, sconf, ssF, sDomN, stdMod, }
        = window.b$l.apptree({});
    wrkwin.start8finish_media8Ess8Legend_resize__upcreate =
           start8finish_media8Ess8Legend_resize__upcreate;
    wrkwin.doesTopContainersSizing = doesTopContainersSizing;
    wrkwin.makes_svgViewBox = makes_svgViewBox;
    wrkwin.calculateSliderWidth = calculateSliderWidth;
    return;


    ///=============================================================================
    /// //\\ restricts and sets super root and text pane sizes,
    //       main resize engine manager,
    ///      used in resize and in master-dividor-slider
    ///=============================================================================
    function start8finish_media8Ess8Legend_resize__upcreate(
             draggerMove,
             doDividorSynch,
    ) {
        // legend tables shown only in some subessays must be shown or
        // hidden for the current one before the legend is measured
        haff(ssF, 'updatesLegendTablesDisplay');
        if (
            //isMobile
            ns.widthThresholds[fconf.MOBILE_MEDIA_QUERY_WIDTH_THRESHOLD]()
        ) {
            wrkwin.preparesMobile();
        } else {
            wrkwin.preparesDesktop({
                draggerMove,
                doDividorSynch,
            });
        }
        haff(stdMod, 'model8media_upcreate');
    }
    ///========================================================
    /// \\// restricts and sets super root and text pane sizes,
    ///========================================================


    function doesTopContainersSizing() {
        sDomN.simSScene$
            .css('width', stdMod.simSceneW.toFixed(1) + 'px')
            .css('height', stdMod.simSceneH.toFixed(1) + 'px')
            ;
        stdMod.simScene$
            .css('width', stdMod.simSceneW.toFixed(1) + 'px')
            .css('height', stdMod.simSceneH.toFixed(1) + 'px')
            ;
    }


    ///=============================================================================
    /// expands media playable area to margins
    /// be aware: this can damage shrink to mobile: do cleanup in mobile,
    ///=============================================================================
    function makes_svgViewBox() {
        const offset_x    = stdMod.svgVB_offsX.toFixed(4);
        const offset_y    = '0';
        const width       = stdMod.svgVB_W.toFixed(4);
        const height      = stdMod.svgVB_H.toFixed(4);
        // **api svg viewable area horizontal legend
        // |x=offset_x < 0 ------------------- |x=0---------------x=width-1|
        // |<-------------- offset_x -------- >|<----narrow width -------->|
        // |<--------------------- width --------------------------------->|
        // |<---beginning-of-view-----------------------------end-of-view->|

        const viewBox =
            offset_x + ' ' + offset_y + ' ' +
            width +    ' ' + height;
        stdMod.mmedia.setAttributeNS(
            null, 'viewBox', viewBox,
        );
    }

    function calculateSliderWidth() {
        //Uses bgImgW rather than eg. simSceneW.  This ensures the slider
        //always lines up with the same parts of the figures.  If simSceneW is
        //used, it doesn't take into account additional padding that's added
        //to the model area sometimes.  This leads to the width being wrong
        //sometimes.
        return stdMod.bgImgW * sconf.BASES_SLIDER_WIDTH_FACTOR;
    }
})();
