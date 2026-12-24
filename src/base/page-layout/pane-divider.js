(function () {
    const {
        $$, nspaste, cssp, d8dp,
        fapp, fmethods, fconf, sDomN, wrkwin, dividerFractions,
        amode,
    } = window.b$l.apptree({
    });
    wrkwin.loadsDividerPosition = loadsDividerPosition;
    wrkwin.storesDividerPosition = storesDividerPosition;
    wrkwin.createsDivider = createsDivider;
    return;


    ///=============================================================================
    /// Store partition handle positions in sessionStorage
    ///=============================================================================
    //This allows them to be...
    //-Different for the text and video tabs
    //-Remembered when refreshing the page

    function dividerPositionKey() {
        //Determine the key (in sessionStorage) for the current tab (text or video).
        //Note that amode['aspect'] stores the relevant tab information.  It equals 'video'
        //for the video tab (also 'video' for the "Elucidation" tab for "Book 1, Sec 1, Lemma 9").
        //Otherwise something else for the text tab such as 'english'.
        const isVideo = amode['aspect'] === 'video';
        return "pos-partition-handle-" + (isVideo ? "video" : "text");
    }

    function loadsDividerPosition() {
        //Load partition handle values for the current tab from sessionStorage.
        if (dividerFractions?.length === 2 && wrkwin?.divider?.achieved?.achieved) {
            const key = dividerPositionKey();
            const value = sessionStorage.getItem(key);
            //Load values if exist.
            if (value) {
                const values = JSON.parse(value);
                if (values?.dividerFractions?.length === 2 && values?.achieved?.length === 2) {
                    dividerFractions[0] = values.dividerFractions[0];
                    dividerFractions[1] = values.dividerFractions[1];
                    wrkwin.divider.achieved.achieved = nspaste([], values.achieved);
                    return;
                }
            }

            //Values not set so use default.
            const dividerFractionsDefault = defaultDividerFractions();
            dividerFractions[0] = dividerFractionsDefault[0];
            dividerFractions[1] = dividerFractionsDefault[1];
            wrkwin.divider.achieved.achieved = nspaste([], dividerFractions);
        }
    }

    function storesDividerPosition() {
        //Store partition handle values for the current tab in sessionStorage.
        const values = {
            dividerFractions: wrkwin?.dividerFractions || "",
            achieved: wrkwin?.divider?.achieved?.achieved || ""
        };

        const key = dividerPositionKey();
        sessionStorage.setItem(key, JSON.stringify(values));
    }


    //=========================================================
    /// creates DividerResizer
    //=========================================================
    function defaultDividerFractions() {
        const fracLeft = fconf.ESSAY_FRACTION_IN_WORKPANE;
        return [fracLeft, 1 - fracLeft];
    }

    function createsDivider() {
        nspaste(dividerFractions, defaultDividerFractions());
        wrkwin.divider = {};

        //---------------------------
        // //\\ dom roots
        //      root, handle, and css-placeholder
        //---------------------------
        const wResizer = $$
            .c('div')
            .a('class', cssp +'-resizable-handle')
            .a('id', cssp +'-resizable-handle')
            .to(sDomN.simSScene$)
            ();
        const mediaHorizontalHandler = $$
            .c('img')
            .a('src', fconf.engineImg + '/vertical.png')
            .to(wResizer)
            ();
        ///dynamic CSS placeholder
        sDomN.mediaHorizontalHandlerCSS$ = $$.style().to(document.head);
        //---------------------------
        // \\// dom roots
        //---------------------------


        //.........................................
        // creates lower-layer framework
        //.........................................
        const D8D_fw = fmethods.panesD8D = d8dp.crePointFW_BSLd8d1CHAMBER({
            dragSurface: fapp.fappRoot$(),
        });

        ///============================================================
        /// creates point dragger
        ///============================================================
        //.id is vital to have for removing extra disk over divider
        wrkwin.divider.spinnerClsId = 'divider';   //makes a placeholder for handler
        D8D_fw.pointWrap_2_dragWrap_BSLd8d2PIPE({
            pointWrap: wrkwin.divider,
            update_decPoint: 'update_decPoint_default',
            doProcess: doProcess,
            dragHandleDOM: mediaHorizontalHandler,
            // cursor type set in subroots.css: .bsl-resizable-handle img
        });

        //Load the following now that the dragger is setup.
        loadsDividerPosition();
        return;


        ///=============================================================================
        /// defines drag processor
        ///=============================================================================
        function doProcess(arg) {
            switch (arg.down_move_up) {
                case 'down':
                    //Store the partition handle's start position,
                    //also update the sessionStorage.
                    wrkwin.divider.achieved.achieved = nspaste([], dividerFractions);
                    wrkwin.storesDividerPosition();
                    break;
                case 'move':
                    //Move the partition handle, and adjust the width
                    //of the text and model areas.
                    const xOffset = arg.surfMove[0];
                    wrkwin.laysOutPage(xOffset);
                    break;
            }
        }
    }
})();
