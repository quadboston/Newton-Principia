(function () {
    const { wrkwin, fconf, sconf, sDomN, stdMod } = window.b$l.apptree({});
    wrkwin.laysOutMobile = laysOutMobile;

    //Pixels to add to the height of the diagram and legend, found by trial.
    //todo: the narrower the window, the more space these leave below
    const HEIGHT_CORRECTIONS = {
        b1sec1lemma9: 320,
        b1sec1lemma10: 320,
        b1sec1lemma11: 570,
        b1sec2prop1: 100,
        b1sec2prop2: 100,
        b1sec2prop6: 150,
        b1sec2prop7: -100,
        b1sec2prop9: -100,
        b1sec2prop10: -100,
        b1sec3prop12: 100,
        b1sec3prop13: -100,
        b1sec3prop17: -170,
        b1sec5lemma20: -1150,
        b1sec5lemma21: -1100,
    };
    return;


    //from top to bottom: the essay, the diagram, as wide as the page, and
    //the legend
    function laysOutMobile() {
        const width = window.innerWidth * (1 - fconf.RIGHT_WORKAREA_MARGIN) - 50;
        const height = width * stdMod.simSceSvg_narrowestAsp;
        let viewBoxH = height * (sconf.innerMediaWidth / width);
        let simSceneH;
        if (sDomN.sliderGroup$) {
            //extends the diagram to make room for the slider
            viewBoxH += viewBoxH * (sconf.sappId === 'b1sec1lemma4' ? 0.25 : 0.1);
            simSceneH = viewBoxH + 750;
            placesSliderGroup(width);
        } else {
            const legendBox = stdMod.legendRoot$().getBoundingClientRect();
            simSceneH = viewBoxH + legendBox.height +
                        (HEIGHT_CORRECTIONS[fconf.sappId] || 0);
        }
        wrkwin.sizesDiagram({
            bgImgW: width,
            bgImgOffset: 0,
            svgSceneW: width,
            viewBoxH,
            simSceneW: width,
            simSceneH,
        });

        //the text's height depends on the essay's width
        sDomN.essaionsRoot$.css('width', '92%');
        sDomN.essaionsRoot$
            .css('height', measuresEssayHeight().toFixed(2) + 'px');
        stdMod.svgScene.style.width = '100%';
        stdMod.imgRk.dom$
            .css('width', '100%')
            .css('left', '0px');
        stdMod.legendRoot$
            .css('top', '10px')
            .css('left', '0px');
    }


    //the slider of lemmas 2, 3 and 4
    function placesSliderGroup(diagramWidth) {
        const width = diagramWidth * sconf.BASES_SLIDER_WIDTH_FACTOR;
        sDomN.sliderGroup$
            .css('display', 'inline-block')
            //its z-index has no effect with position "static", and then the
            //image, which is empty by default, can cover the slider, so that
            //it can't be dragged, as in lemma 4
            .css('position', 'relative')
            .css('top', '-80px')
            .css('left', '0px')
            .css('width', `${width}px`);
    }


    //the height of the essay's text, but at most half of the window, and at
    //least enough to show part of the menu on the left
    function measuresEssayHeight() {
        let height = 250;
        sDomN.essaionsRoot$.children(child => {
            height = Math.max(height, child.getBoundingClientRect().height);
        });
        return Math.min(height, window.innerHeight/2);
    }
})();
