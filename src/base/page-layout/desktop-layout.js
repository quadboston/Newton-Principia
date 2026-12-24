(function () {
    const { wrkwin, fconf, sconf, sDomN, stdMod } = window.b$l.apptree({});
    wrkwin.laysOutDesktop = laysOutDesktop;

    //The height of the bar at the top of the page.  Measuring it instead
    //leaves a gap below the divider, as it changes while the page loads.
    const NAV_BAR_HEIGHT = 76;
    //room below the diagram and the legend for the version number
    const BOTTOM_MARGIN = 50;
    return;


    function laysOutDesktop(dividerMove) {
        const pageWidth =
            window.innerWidth * (1 - fconf.RIGHT_WORKAREA_MARGIN);
        const pageHeight = window.innerHeight -
            (fconf.doDisplayPageTopNavigatMenu ? NAV_BAR_HEIGHT : 0);
        const slidersHeight = measuresSliderGroup();
        const legend = measuresLegend();

        //the part of the legend's width that fits beside the narrowest essay
        const fittingLegendWidth =
            Math.min(legend.width, pageWidth - fconf.ESSAY_MIN_WIDTH);
        const essayWidth = wrkwin.placesDivider({
            pageWidth,
            minRightWidth: Math.max(fittingLegendWidth, fconf.MODEL_MIN_WIDTH),
            dividerMove,
        });

        const layout = choosesLegendPlace({
            rightWidth: pageWidth - essayWidth,
            rightHeight: pageHeight - sDomN.helpBoxAboveMedia$.box().height,
            slidersHeight,
            legend,
            fittingLegendWidth,
        });
        wrkwin.sizesDiagram({
            ...layout,
            viewBoxH: layout.svgSceneH * (sconf.innerMediaWidth / layout.bgImgW),
        });
        placesSliderGroup(layout);

        sDomN.essaionsRoot$
            .css('width', (essayWidth - 40).toFixed() + 'px')
            .css('height', (pageHeight - 20).toFixed() + 'px');
        //the divider is as high as this element
        sDomN.simSScene$.css('height', pageHeight.toFixed() + 'px');
        stdMod.svgScene.style.width = layout.svgSceneW.toFixed() + 'px';
        stdMod.imgRk.dom$
            .css('width', layout.bgImgW.toFixed() + 'px')
            .css('left', layout.bgImgOffset.toFixed() + 'px');
        stdMod.legendRoot$
            .css('left', layout.legendLeft)
            .css('top', layout.legendTop);
    }


    //the slider below the diagram in lemmas 2, 3 and 4; returns its height
    function measuresSliderGroup() {
        const sliderGroup$ = sDomN.sliderGroup$;
        if (!sliderGroup$) return 0;
        const height = sliderGroup$.box().height;
        sliderGroup$.css('position', 'absolute');
        return height;
    }


    function measuresLegend() {
        const box = stdMod.legendRoot$().getBoundingClientRect();
        let width = box.width;
        let height = 0;
        stdMod.legendRoot$.children(child => {
            const childBox = child.getBoundingClientRect();
            width = Math.max(width, childBox.width);
            height = Math.max(height, childBox.height);
        });
        //60 leaves room below the legend for the version number
        return { width, height: Math.max(height + 60, box.height) };
    }


    //returns the sizes of the diagram, and the legend's position, with the
    //legend either to the right of the diagram or below it
    function choosesLegendPlace(room) {
        const right = putsLegendRight(room);
        const below = putsLegendBelow(room);

        //A lemma can prefer its legend below, as an orbit lemma does while
        //its graph is hidden.  The legend then goes below unless the diagram
        //is larger with it on the right, as where the height limits the
        //diagram.
        if (stdMod.prefersLegendBelowMedia) {
            return right.bgImgW > below.bgImgW ? right : below;
        }

        const { rightWidth, rightHeight, legend, fittingLegendWidth } = room;
        const widthForHeight = below.svgSceneH / stdMod.simSceSvg_narrowestAsp;
        const hasRoomOnRight = widthForHeight + fittingLegendWidth < rightWidth;
        //a legend that's low and wide looks out of place on the right
        const isLegendHighEnough =
            rightHeight/rightWidth < 3*legend.height/fittingLegendWidth;
        return hasRoomOnRight && isLegendHighEnough ? right : below;
    }


    function putsLegendRight({
        rightWidth, rightHeight, slidersHeight, legend,
    }) {
        const svgSceneW = rightWidth - legend.width + 20;
        const svgSceneH = rightHeight - BOTTOM_MARGIN;
        const bgImgW = Math.min(
            svgSceneH / stdMod.simSceSvg_narrowestAsp - slidersHeight,
            svgSceneW);
        return {
            bgImgW,
            bgImgOffset: Math.max(0, (svgSceneW - bgImgW) / 2),
            svgSceneW,
            svgSceneH,
            simSceneW: svgSceneW + 20,
            simSceneH: svgSceneH,
            legendLeft: (svgSceneW + 7).toFixed() + 'px',
            legendTop: '0px',
        };
    }


    function putsLegendBelow({
        rightWidth, rightHeight, slidersHeight, legend, fittingLegendWidth,
    }) {
        const svgSceneW = rightWidth + 20;
        const svgSceneH = rightHeight - legend.height;
        const bgImgW = Math.min(
            svgSceneH / stdMod.simSceSvg_narrowestAsp,
            rightWidth - sconf.main_horizontal_divider_width_px,
        ) - slidersHeight;
        const legendLeft = Math.max(0, (rightWidth - fittingLegendWidth) / 2);
        return {
            bgImgW,
            bgImgOffset: Math.max(0, (rightWidth - bgImgW) / 2),
            svgSceneW,
            svgSceneH,
            simSceneW: svgSceneW,
            simSceneH: rightHeight,
            legendLeft: legendLeft.toFixed(2) + 'px',
            legendTop: (svgSceneH + 10).toFixed() + 'px',
        };
    }


    //centers the slider of lemmas 2, 3 and 4 just above the bottom of the
    //book's picture
    function placesSliderGroup({ bgImgW, simSceneW }) {
        const sliderGroup$ = sDomN.sliderGroup$;
        if (!sliderGroup$) return;
        const pictureHeight = bgImgW * stdMod.simSceSvg_narrowestAsp;
        const top = pictureHeight - (sconf.sappId === 'b1sec1lemma4' ? 25 : 20);
        const width = bgImgW * sconf.BASES_SLIDER_WIDTH_FACTOR;
        sliderGroup$
            .css('top', top.toFixed() + 'px')
            .css('width', `${width}px`)
            .css('left', ((simSceneW - width) / 2).toFixed() + 'px');
    }
})();
