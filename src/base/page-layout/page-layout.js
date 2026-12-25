//Fits the page to the window.  On desktop the essay is on the left and the
//diagram with its legend on the right, with a divider between them that the
//reader can drag.  On mobile the essay, the diagram and its legend are
//stacked, in that order.
//
//The diagram is an svg element, drawn over the book's picture.  Where there's
//room, the svg element is wider than the picture:
//
//  |<-------------------- simSceneW -------------------->|
//  |<------------------ svgSceneW ------------------>|
//  |<- bgImgOffset ->|<----- bgImgW ----->|
//                    the book's picture
(function () {
    const { wrkwin, fconf, sconf, ssF, sDomN, stdMod }
        = window.b$l.apptree({});
    wrkwin.laysOutPage = laysOutPage;
    wrkwin.sizesDiagram = sizesDiagram;
    return;


    //dividerMove is given only while the reader drags the divider: how far,
    //in pixels, it is from where the drag started
    function laysOutPage(dividerMove) {
        //shows the text and the legend tables of the current subessay, and
        //hides the others, before the essay and the legend are measured
        ssF.updatesSubessay();
        ssF.updatesLegendTablesDisplay();

        const isMobile =
            window.matchMedia(`(max-width: ${fconf.MOBILE_MEDIA_QUERY_WIDTH_THRESHOLD}px)`).matches;
        if (isMobile) {
            wrkwin.laysOutMobile();
        } else {
            wrkwin.laysOutDesktop(dividerMove);
        }
        stdMod.model8media_upcreate?.();
    }


    //sizes the diagram and the elements around it; all sizes are in pixels,
    //except viewBoxH, which is in the units of the svg element's viewBox
    function sizesDiagram({
        bgImgW,
        bgImgOffset,
        svgSceneW,
        viewBoxH,
        simSceneW,
        simSceneH,
    }) {
        Object.assign(stdMod, { bgImgW, bgImgOffset, svgSceneW, simSceneW });

        //x = 0 of the viewBox is the picture's left edge
        const viewBoxUnitsPerPixel = sconf.innerMediaWidth / bgImgW;
        const viewBoxX = -bgImgOffset * viewBoxUnitsPerPixel;
        const viewBoxW = svgSceneW * viewBoxUnitsPerPixel;
        stdMod.svgScene.setAttribute(
            'viewBox',
            `${viewBoxX.toFixed(4)} 0 ${viewBoxW.toFixed(4)} ${viewBoxH.toFixed(4)}`
        );

        [sDomN.diagramPane$, stdMod.simScene$].forEach(container$ => {
            container$
                .css('width', simSceneW.toFixed(1) + 'px')
                .css('height', simSceneH.toFixed(1) + 'px');
        });
    }
})();
