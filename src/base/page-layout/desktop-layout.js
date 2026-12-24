(function () {
    const { fmethods, haz, nspaste, wrkwin, fconf,
        sconf, sDomN, dividorFractions, stdMod, }
        = window.b$l.apptree({});
    wrkwin.preparesDesktop = preparesDesktop;
    return;


    function preparesDesktop({
        draggerMove,
        doDividorSynch,
    }) {
        //========================================
        // //\\ phase 1. detects parameters
        //========================================
        const winW        = window.innerWidth * (1-fconf.RIGHT_WORKAREA_MARGIN);

        // patch: hard coding height so it doesn't shift causing gap below
        // partition on page load.
        // note: will need to be adjusted if nav bar layout changes
        const navBarHeight = 76;

        const SSceneH     = window.innerHeight -
                          (fconf.doDisplayPageTopNavigatMenu ?
                            navBarHeight : 0
                          );
        ///-------------------------------------------
        ///slider group patch for lemmas 2, 3, 4
        ///-------------------------------------------
        let bases_slidersH = 0;
        const sliderGroup$ = sDomN.sliderGroup$;
        if (sliderGroup$) {
            bases_slidersH = sliderGroup$() ?
                sliderGroup$.box().height : 0;
            sliderGroup$.css('position', 'absolute');
        }

        //-------------------------------------------
        // //\\ calculates legend
        //-------------------------------------------
        let legendWidth = 0, legendHeight = 0;

        //measures container legend box children
        stdMod.legendRoot$.children(child => {
            const boxChild = child.getBoundingClientRect();
            legendWidth = Math.max(legendWidth, boxChild.width);
            legendHeight = Math.max(legendHeight, boxChild.height);
        });

        //measures container legend box itself
        const boxLegend = stdMod.legendRoot$().getBoundingClientRect();
        legendWidth = Math.max(legendWidth, boxLegend.width);

        legendHeight += 60;
        //adds gap at bottom page so data doesn't
        //overlap version number

        legendHeight = Math.max(legendHeight, boxLegend.height);
        const consideredLegendWidth = Math.min(legendWidth, winW - fconf.ESSAY_MIN_WIDTH);
        //-------------------------------------------
        // \\// calculates legend
        // \\// phase 1. detects parameters
        //========================================


        //========================================
        // //\\ phase 2. calculates new values
        //========================================
        //Distribute the window width between the essay/text area, and the area to the right of it.
        //Note that essay/text area constraints have priority.

        //Compute the desired width of the right area.
        let proposedRightW = 0;
        if (draggerMove == null) {
            //Partition handle was NOT moved (eg. window resize, tab pressed).
            //Frac represents partition handle's current position.
            const frac = dividorFractions;
            proposedRightW = frac[1] / (frac[0] + frac[1]) * winW;
        } else {
            //Partition handle was moved (draggerMove is the x offset from where it started).
            //Frac represents partition handle's starting position (before dragging).
            const frac = wrkwin.dividor.achieved.achieved;
            //When dragging the media area width changes, so offset by draggerMove.
            proposedRightW = frac[1] / (frac[0] + frac[1]) * winW - draggerMove;
        }
        proposedRightW = Math.max(
            consideredLegendWidth,
            fconf.MODEL_MIN_WIDTH,
            proposedRightW
        );

        //Compute the essayWidth.
        let essayWidth = Math.max(fconf.ESSAY_MIN_WIDTH, winW - proposedRightW);
        if (draggerMove == null) {
            //As the browser is widened, the text and model areas maintain a specific ratio
            //until the text reaches a max-width, after which all extra space is allocated
            //to the model area. The following ensures the same happens in reverse.
            //
            //If essayWidth would be above it's maximum set it to that, and don't update
            //wrkwin.dividor.achieved.achieved so that the desired ratio is remembered.
            //Otherwise when decreasing both areas would decrease at a new ratio.  Note
            //that wrkwin.dividor is still updated.
            const frac = wrkwin.dividor.achieved.achieved;
            const essayWidthNoMax = frac[0] / (frac[0] + frac[1]) * winW;
            if (essayWidthNoMax > fconf.ESSAY_MAX_WIDTH) {
                essayWidth = fconf.ESSAY_MAX_WIDTH;
                doDividorSynch = false;
            }
        }
        //Constrain to ensure not above maximum.
        essayWidth = Math.min(essayWidth, fconf.ESSAY_MAX_WIDTH);

        //Finally calculate width of the right area.
        proposedRightW = winW - essayWidth;
        //========================================
        // \\// phase 2. calculates new values
        //========================================

        //==========================================================
        // //\\ phase 3. synchs results with dividor-slider states
        //==========================================================
        const fracLeft = essayWidth / winW;
        dividorFractions[0] = fracLeft;
        dividorFractions[1] = 1 - fracLeft;
        if (doDividorSynch) {
            //Refer to "As the browser is widened..." comment (phase 2), for more detail on when
            //achieved needs to be set here.
            wrkwin.dividor.achieved.achieved = nspaste([], dividorFractions)
            fmethods.panesD8D.updateAllDecPoints();
        }
        //Store the following (when resizing the window or dragging the partition handle).
        wrkwin.storePosPartitionHandle();
        //==========================================================
        // \\// phase 3. synchs results with dividor-slider states
        //==========================================================


        //===============================================
        // //\\ phase 4. allocates widths and heights
        //===============================================
        let simSceneH = SSceneH

            //todo make variable via fconf....
            - sDomN.helpBoxAboveMedia$.box().height; //=helpBoxHeight

        const svgW_Leg = (simSceneH - legendHeight) / stdMod.simSceSvg_narrowestAsp;
        //but, really available width can be smaller:

        //***************************************************************************
        //svgW_min is narrowestASP-synched narrowest width
        const svgW_min = Math.min(
            proposedRightW - sconf.main_horizontal_dividor_width_px,
            svgW_Leg);
        //***************************************************************************

        //a lemma can prefer its legend below the media, as an orbit lemma
        //does while its graph is hidden; the legend goes there unless it
        //leaves the media smaller than the legend on the right would, as
        //where the media's height limits it; these widths are bgImgW's
        //below for each place
        const mediaW_legendRight = Math.min(
            (simSceneH - 50) / stdMod.simSceSvg_narrowestAsp - bases_slidersH,
            proposedRightW - legendWidth + 20);
        const mediaW_legendBelow = svgW_min - bases_slidersH;

        let wideScreen_flag, bgImgW, legendMargin, bgImgOffset,
            simSceneW, svgSceneW, svgSceneH;
        //-------------------------------------------------------------
        // //\\ wide screen,
        //      legend stays on the right from model
        //-------------------------------------------------------------
        if (
            stdMod.prefersLegendBelowMedia ?
                mediaW_legendRight > mediaW_legendBelow :
                (
                svgW_Leg + consideredLegendWidth < proposedRightW &&
                ////narrow screen,
                //if legend aspect ratio is too small, then
                //doesn't give right side space to legend: will look silly,
                simSceneH/proposedRightW < 3*legendHeight/consideredLegendWidth
                )
        ) {
            ////wide screen
            wideScreen_flag = true;
            simSceneH -= 50; // margin at bottom of page (give version # space)
            //now we calculate H-restriction again
            const svgW            = proposedRightW - legendWidth + 20;
            // bases_slidersH to ensure svg sliders don't get cut off
            bgImgW = Math.min(
                                    (simSceneH / stdMod.simSceSvg_narrowestAsp
                                        - bases_slidersH),
                                    svgW);
            legendMargin = 7;
            bgImgOffset = Math.max(0, (svgW - bgImgW) / 2);
            simSceneW = svgW + 20; // so tool tip and sliderGroup$ line up to svg canvas
            svgSceneW = svgW;
            svgSceneH = simSceneH;
        //-------------------------------------------------------------
        // \\// wide screen,
        //-------------------------------------------------------------
        } else {
            ////narrow screen
            wideScreen_flag = false;

            //svg canvas height is dynamic to maximize use of space
            svgSceneH = simSceneH - legendHeight;

            //-------------------------------------------------
            //does set media width
            //-------------------------------------------------
            // if bases_slidersH (L2-4) shrink model so slider fits inside canvas too
            bgImgW = svgW_min - bases_slidersH;
            //-------------------------------------------------
            //:does set setting legendMarginr
            //-------------------------------------------------
            //does centering legend below the media
            legendMargin = Math.max(0,
                (proposedRightW - consideredLegendWidth) / 2);
            bgImgOffset = Math.max(0,
                (proposedRightW - bgImgW) / 2);
            simSceneW = proposedRightW + 20;
            svgSceneW = simSceneW;
        }
        //===============================================
        // \\// phase 4. allocates widths and heights
        //===============================================

        //--------------------------------------------------------------------
        // //\\ exports sizes
        //--------------------------------------------------------------------
        stdMod.simSceneW    = simSceneW;
        stdMod.simSceneH    = simSceneH; //contains legend for narrow screens
        stdMod.svgSceneW    = svgSceneW; //common width: =simSceneW
        stdMod.svgSceneH    = svgSceneH; //no leg.

        //-------------------------------------------------------
        //these 3 things carry
        //  place-reserved-to-fit-bg-image === minimal-place-for-svg
        //  in CSS-model
        stdMod.bgImgOffset  = bgImgOffset; //positive or 0
        stdMod.bgImgW       = bgImgW;      //svgSceneW - offsets
        //used only in lemma2:
        stdMod.bgImgH       = stdMod.bgImgW * stdMod.simSceSvg_narrowestAsp;
        //-------------------------------------------------------

        //see **api innerMediaHeight
        const picCSS_2_svgmodel = sconf.innerMediaWidth / stdMod.bgImgW;
        //apparently "basic svg width( bgPictureWidth ) + margins(due widening screen)
        stdMod.svgVB_W        = stdMod.svgSceneW * picCSS_2_svgmodel;
        stdMod.svgVB_H        = stdMod.svgSceneH * picCSS_2_svgmodel;
        stdMod.svgVB_offsX    = -stdMod.bgImgOffset * picCSS_2_svgmodel;
        //--------------------------------------------------------------------
        // \\// exports sizes
        //--------------------------------------------------------------------

        //===============================================
        // //\\ phase 5. finalizes widths and heights
        //===============================================
        //Placed after "exports sizes" section to ensure slider width
        //calculation has updated values.

        if (sliderGroup$ && sconf.BASES_SLIDER_WIDTH_FACTOR != null) {
            const sliderWidth = wrkwin.calculateSliderWidth();
            let sliderTop; // offset slider so it appears within canvas
            if (sconf.sappId === 'b1sec1lemma4') {
                sliderTop = stdMod.bgImgH - 25;
            } else { // L1, L2
                sliderTop = stdMod.bgImgH - 20;
            }
            sliderGroup$
                .css('top', sliderTop.toFixed() + 'px')
                .css('width', `${sliderWidth}px`)
                .css('left', ((simSceneW - sliderWidth) / 2).toFixed() + 'px')
                ;
        }


        wrkwin.makes_svgViewBox();
        wrkwin.doesTopContainersSizing();

        buildsNonMobile({
            wideScreen_flag,
            SSceneH,
            essayWidth,

            bgImgW,
            bgImgOffset,

            svgSceneW,
            legendMargin,
        });
        //===============================================
        // \\// phase 5. finalizes widths and heights
        //===============================================
    }


    function buildsNonMobile({
        wideScreen_flag,
        SSceneH,
        essayWidth,

        bgImgW,
        bgImgOffset,

        svgSceneW,
        legendMargin,
    }) {
        //-------------------------------------------------------------
        // //\\ essay
        //      width is a scapegoat for failing width adjustment
        //-------------------------------------------------------------
        const essW_str  = (essayWidth
            // manual safety patch
            // decrease essay to give more space for fluind media and legend
            - 40
            ).toFixed()+'px';
        const essH_str = (SSceneH
                            - 20  //todm
                       ).toFixed()+'px';
        sDomN.essaionsRoot$
            .css('width',  essW_str)
            .css('height',  essH_str)
            ;
        //-------------------------------------------------------------
        // \\// essay
        //-------------------------------------------------------------

        //---------------------------------------------------------
        // //\\ super scene csss
        //---------------------------------------------------------
        sDomN.simSScene$
            //needed for horizontal dividor setting of 100%
            .css('height', SSceneH.toFixed() + 'px')
            ;
        //---------------------------------------------------------
        // \\// super scene csss
        //---------------------------------------------------------

        //---------------------------------------------------------
        // //\\ medias spatial css
        //---------------------------------------------------------
        //compares with initial landing config:
        stdMod.svgScene.style.width =
            stdMod.svgSceneW.toFixed() + 'px';

        const imgDom$ = haz(stdMod.imgRk, 'dom$');
        imgDom$ && imgDom$  //if image exists
            .css('width', bgImgW.toFixed() + 'px')
            .css('left', bgImgOffset.toFixed() + 'px')
            ;
        //---------------------------------------------------------
        // \\// medias spatial css
        //---------------------------------------------------------


        //---------------------------------------------------------
        // //\\ legend css
        //---------------------------------------------------------
        if (wideScreen_flag) {
            stdMod.legendRoot$
                .css('left', (svgSceneW + legendMargin).toFixed() + 'px')
                .css('top', '0px')
                ;
        } else {
            stdMod.legendRoot$
                .css('top', (stdMod.svgSceneH + 10).toFixed()+'px')
                .css('left', legendMargin.toFixed(2) + 'px')
                ;
        }
        //---------------------------------------------------------
        // \\// legend css
        //---------------------------------------------------------


        //--------------------
        // //\\ video css
        //--------------------
        ///this is a part of essaion text pane,
        ///this only modifies a whole CSS for this element
        ///the whole CSS in in file fapp.css.js
        // //\\ video preparations
        const videoW      = essayWidth;
        const videoH      = videoW*10/16;
        const videoW_px   = videoW.toFixed(2) + 'px';
        const videoH_px   = videoH.toFixed(2) + 'px';
        // \\// video preparations
        sDomN.mediaHorizontalHandlerCSS$.html(`
            .bsl-showreel-video-wrap {
                width   : ${videoW_px};
                height  : ${videoH_px};
            }
        `);
        //--------------------
        // \\// video css
        //--------------------
    }
})();
