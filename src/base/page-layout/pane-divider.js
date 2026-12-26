//The divider between the essay and the diagram on desktop, which the reader
//can drag.  Its position is the fraction of the page's width that the essay
//has.
(function () {
    const { $$, cssp, d8dp, fapp, fconf, sDomN, wrkwin, amode }
        = window.b$l.apptree({});
    wrkwin.createsDivider = createsDivider;
    wrkwin.loadsDividerPosition = loadsDividerPosition;
    wrkwin.placesDivider = placesDivider;

    //the essay's fraction now
    let essayFraction;
    //The fraction from which a drag, or a resize of the window, is worked out.
    //It differs from essayFraction during a drag, and while the window is so
    //wide that the essay has its maximum width.
    let baseFraction;

    let dragFramework;
    return;


    function createsDivider() {
        const divider = $$
            .create('div')
            .attr('class', cssp +'-resizable-handle')
            .attr('id', cssp +'-resizable-handle')
            .to(sDomN.diagramPane$)
            ();
        //only this image can be dragged; its cursor is set in subroots.css
        const handle = $$
            .create('img')
            .attr('src', fconf.engineImg + '/vertical.png')
            .to(divider)
            ();

        dragFramework = d8dp.crePointFW_BSLd8d1CHAMBER({
            dragSurface: fapp.fappRoot$(),
        });
        dragFramework.pointWrap_2_dragWrap_BSLd8d2PIPE({
            pointWrap: {},
            update_decPoint: 'update_decPoint_default',
            doProcess: processesDrag,
            dragHandleDOM: handle,
        });
        loadsDividerPosition();
    }


    function processesDrag({ down_move_up, surfMove }) {
        if (down_move_up === 'down') {
            baseFraction = essayFraction;
            storesDividerPosition();
        } else if (down_move_up === 'move') {
            wrkwin.laysOutPage(surfMove[0]);
        }
    }


    //returns the essay's width, and moves the divider there; everything to
    //the right of the essay gets the rest of the page's width
    function placesDivider({
        pageWidth,
        minRightWidth,
        dividerMove, //given only during a drag
    }) {
        const isDragged = dividerMove !== undefined;
        const wantedRightWidth = isDragged ?
            (1 - baseFraction) * pageWidth - dividerMove :
            (1 - essayFraction) * pageWidth;
        const rightWidth = Math.max(minRightWidth, wantedRightWidth);

        //the limits on the essay's width have priority over the right side's
        let essayWidth = Math.max(fconf.ESSAY_MIN_WIDTH, pageWidth - rightWidth);
        essayWidth = Math.min(essayWidth, fconf.ESSAY_MAX_WIDTH);

        //As the window widens, the essay keeps its fraction until it has its
        //maximum width.  baseFraction stays the same from there on, so that
        //the essay gets its fraction back when the window narrows again.
        const isPastMaxWidth = !isDragged &&
            baseFraction * pageWidth > fconf.ESSAY_MAX_WIDTH;
        if (isPastMaxWidth) {
            essayWidth = fconf.ESSAY_MAX_WIDTH;
        }

        essayFraction = essayWidth / pageWidth;
        if (!isDragged && !isPastMaxWidth) {
            baseFraction = essayFraction;
            dragFramework.updateAllDecPoints();
        }
        storesDividerPosition();
        return essayWidth;
    }


    // //\\ the position is kept when the page is reloaded, separately for the
    //      text and video tabs
    function storageKey() {
        //the aspect is "video", or the text's version, such as "english"
        const tab = amode.aspect === 'video' ? 'video' : 'text';
        return 'divider-position-' + tab;
    }


    function storesDividerPosition() {
        sessionStorage.setItem(
            storageKey(), JSON.stringify({ essayFraction, baseFraction }));
    }


    function loadsDividerPosition() {
        const stored = JSON.parse(sessionStorage.getItem(storageKey()));
        essayFraction = stored?.essayFraction ?? fconf.ESSAY_FRACTION_IN_WORKPANE;
        baseFraction = stored?.baseFraction ?? fconf.ESSAY_FRACTION_IN_WORKPANE;
    }
    // \\//
})();
