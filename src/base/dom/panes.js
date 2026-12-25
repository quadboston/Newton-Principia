(function () {
    const {
        ns, $$,
        fapp, fconf, sconf,
        sDomF, sDomN,
        stdMod, wrkwin,
    } = window.b$l.apptree({
    });
    sDomF.createPanes = createPanes;
    sDomF.createHelpBox = createHelpBox;
    sDomF.createDiagramElements = createDiagramElements;
    return;


    function createPanes() {
        //==============================================================
        // //\\ essay and media panes
        //==============================================================
        sDomN.essayPane$ = $$.create('div')
            .addClass('bsl-text-widget leftside-menuholder')
            .to(fapp.fappRoot$);
        //: creates media superroot
        sDomN.diagramPane$ = $$.create('div')
            .addClass('bsl-sim-superscene')
            .to(fapp.fappRoot$);
        //==============================================================
        // \\// essay and media panes
        //==============================================================

        sDomF.createTabGroups();
        wrkwin.createsDivider();
    }


    function createHelpBox() {
        const topMediaControls$ = sDomN.topMediaControls$ = $$.create('div')
            .addClass('top-media-controls highlight-text-disabled')
            .to(sDomN.diagramPane$)
            ;
        const wwHelpOnTop$ = sDomN.helpBox$ = $$.create('div')
            .addClass('help-box')
            .to(topMediaControls$())
            ;

        const idleHelpButton$ = $$
            .create('img')
            .addClass("model-help") //todm ... non-elegant ... spread of CSS
            .attr('src', fconf.engineImg + "/lightbulb.svg")
            .attr('alt', "Hover over the diagram to interact")
            .to(wwHelpOnTop$())
            ;
        if (ns.has(fconf.appDecor, 'idleHelpButtonTooltip')) {
            idleHelpButton$.attr('title', fconf.appDecor.idleHelpButtonTooltip);
        }

        $$
            .create('span')
            .addClass("help-box__text")
            .html(fconf.appDecor.helpButtonCaption)
            .to(wwHelpOnTop$())
            ;
    }


    function createDiagramElements() {
        //..........................
        // //\\ media root
        //..........................
        const simScene$ = $$
            .create('div')
            .addClass('bsl-simscene highlight-text-disabled')
            .addClass('model')
            .to(sDomN.diagramPane$)
            ;
        const simScene        = simScene$();
        stdMod.simScene$ = simScene$;
        stdMod.simScene  = simScene;
        //..........................
        // \\// media root
        //..........................

        //..........................
        // //\\ bgimage
        //      , placing it before media
        //..........................
        stdMod.bookPicture = { dom$: $$.create('img').to(stdMod.simScene) };
        //..........................
        // \\// bgimage
        //..........................

        stdMod.svgScene$ = $$.createSvg('svg')
            .attr('preserveAspectRatio', "xMidYMid meet")
            .attr('draggable', "false")
            .to(stdMod.simScene);
        stdMod.svgScene = stdMod.svgScene$();

        if (sconf.ADD_BASES_SLIDER) {
            //l2, 3, 4 patch:
            createBasesSlider();
        }

        stdMod.legendRoot$ = $$
            .create('div')
            .addClass('bsl-legend-root')
            .to(stdMod.simScene);
        if (sconf.ADD_BASES_SLIDER) {
            stdMod.legendRoot$.css('padding-bottom', '15px');
        }
    }

    function createBasesSlider() {
        sDomN.sliderGroup$ = $$.create('div')
            .addClass("slider-group")
            .to(stdMod.simScene)
            .html(`
                <input class="slider" type="range" id="mySlider"><br>
                <span class="slider-label" style="width:99px">
                    <span id="baseSpan" class="number"></span>
                    <span id="baseLabelSpan"></span>
                </span>
            `);
    }
})();
