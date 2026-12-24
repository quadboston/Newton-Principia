(function () {
    const { haz, wrkwin, fconf, sconf, sDomN, stdMod, }
        = window.b$l.apptree({});
    wrkwin.laysOutMobile = laysOutMobile;
    return;


    function laysOutMobile() {
        const wid             = window.innerWidth * (1 - fconf.RIGHT_WORKAREA_MARGIN) - 50;
        stdMod.bgImgW       = wid;
        stdMod.bgImgH       = wid * stdMod.simSceSvg_narrowestAsp;
        stdMod.bgImgOffset  = 0;
        const picCSS_2_svgmodel = sconf.innerMediaWidth / stdMod.bgImgW;

        stdMod.simSceneW    = wid;
        stdMod.svgSceneW    = stdMod.simSceneW;
        stdMod.svgSceneH    = stdMod.bgImgH;

        stdMod.svgVB_W        = stdMod.svgSceneW * picCSS_2_svgmodel;
        stdMod.svgVB_H        = stdMod.svgSceneH * picCSS_2_svgmodel;
        stdMod.svgVB_offsX  = 0;

        const sliderGroup$ = sDomN.sliderGroup$;
        if (sliderGroup$ && sconf.BASES_SLIDER_WIDTH_FACTOR != null) {
            //Ensure the width gets updated as the window changes size
            const sliderWidth = wrkwin.calculateSliderWidth();
            let extendCanvas = stdMod.svgVB_H * 0.1;
            if (sconf.sappId === 'b1sec1lemma4') {
                extendCanvas = stdMod.svgVB_H * 0.25;
            }
            stdMod.svgVB_H += extendCanvas;
            sliderGroup$
                .css('display', 'inline-block')
                //'relative' rather than 'static' so the z-index is enabled for
                //slider-group in mobile mode.  Otherwise an issue can occur
                //where the slider can't be dragged in mobile mode, eg. for L4.
                //When "overlay original diagrams" mode is disabled (the
                //default), and an empty image gets displayed instead of
                //the background image, and it's position and dimensions are
                //such that it can be on top of the slider.
                .css('position', 'relative')
                .css('top', '-80px')
                .css('left', '0px')
                .css('width', `${sliderWidth}px`);
                stdMod.simSceneH = stdMod.svgVB_H + 750;
        } else {
            const legendHeight = stdMod.legendRoot$().getBoundingClientRect().height;
            stdMod.simSceneH = stdMod.svgVB_H + legendHeight;

            // todo: these conditionals aren't ideal but do the trick
            // note: the narrower the window, the greater the space at bottom of page...
            switch (fconf.sappId) {
                case 'b1sec1lemma9': case 'b1sec1lemma10':
                    stdMod.simSceneH += 320;
                    break;
                case 'b1sec1lemma11':
                    stdMod.simSceneH += 570;
                    break;
                case 'b1sec2prop1': case 'b1sec2prop2':
                    stdMod.simSceneH += 100;
                    break;
                case 'b1sec2prop6':
                    stdMod.simSceneH += 150;
                    break;
                case 'b1sec2prop7': case 'b1sec2prop9': case 'b1sec2prop10':
                case 'b1sec3prop13':
                    stdMod.simSceneH -= 100;
                    break;
                case 'b1sec3prop12':
                    stdMod.simSceneH += 100;
                    break;
                case 'b1sec3prop17':
                    stdMod.simSceneH -= 170;
                    break;
                case 'b1sec5lemma20':
                    stdMod.simSceneH -= 1150;
                    break;
                case 'b1sec5lemma21':
                    stdMod.simSceneH -= 1100;
                    break;
                default:
                    //the rest are fine as is
                    break;
            }
        }

        wrkwin.setsSvgViewBox();
        wrkwin.sizesDiagramContainers();
        appliesMobileCss();
    }


    function appliesMobileCss() {
        //------------------------------------------------------------------
        // //\\ essays css
        // //\\ very tedious way to get the necessary height of visible text
        //      by iterating through essaion children-texts
        //------------------------------------------------------------------
        //makes at least part of vertical menu visible
        //todm: make all vertical menu visible:
        let maxHeight = 250;
        sDomN.essaionsRoot$.children(child => {
            const wHeight = child.getBoundingClientRect().height;
            if (maxHeight < wHeight) {
                maxHeight = wHeight;
            }
        });
        //------------------------------------------------------------------
        // \\// very tedious way to get the necessary height of visible text
        //------------------------------------------------------------------

        //todm: why 2 in window.innerHeight/2 ?
        const essH_str = Math.min(maxHeight, window.innerHeight/2
                       ).toFixed(2) + 'px';
        const essW_str = "92%";
        sDomN.essaionsRoot$
            .css('width',  essW_str)
            .css('height',  essH_str)
            ;
        //------------------------------------------------------------------
        // \\// essays css
        //------------------------------------------------------------------


        //----------------------------------------------------------------
        // //\\ medias spatial css
        //----------------------------------------------------------------
        stdMod.svgScene.style.width = '100%';
        const imgDom$ = haz(stdMod.imgRk, 'dom$');
        imgDom$ && imgDom$  //if image exists
            .css('width', '100%')
            .css('left', '0px')
            ;
        //----------------------------------------------------------------
        // \\// medias spatial css
        //----------------------------------------------------------------

        //------------------------------------------------------------------
        // //\\ legend css
        //------------------------------------------------------------------
        stdMod.legendRoot$.css('top', '10px');
        stdMod.legendRoot$.css('left', '0px');
        //------------------------------------------------------------------
        // \\// legend css
        //------------------------------------------------------------------


        //------------------------------------------------------------------
        // //\\ video css
        //------------------------------------------------------------------
        const bgImgW = stdMod.bgImgW;
        const videoW_mobile_px = (0.94*bgImgW).toFixed(2) + 'px';
        const videoH_mobile_px = (0.94*bgImgW*10/16).toFixed(2) + 'px';
        sDomN.mediaHorizontalHandlerCSS$.html(`
            .bsl-showreel-video-wrap {
                width   :${videoW_mobile_px};
                height  :${videoH_mobile_px};
            }
        `);
        //------------------------------------------------------------------
        // \\// video css
        //------------------------------------------------------------------
    }
})();
