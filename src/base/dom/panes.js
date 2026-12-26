//Creates the two panes of the page: the essay pane, with the text and its
//tabs, and the diagram pane, with the help box, the diagram and its legend.
(function () {
    const {
        $$,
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
        sDomN.essayPane$ = $$.create('div')
            .addClass('bsl-text-widget leftside-menuholder')
            .to(fapp.fappRoot$);
        sDomN.diagramPane$ = $$.create('div')
            .addClass('bsl-sim-superscene')
            .to(fapp.fappRoot$);
        sDomF.createTabGroups();
        wrkwin.createsDivider();
    }


    //Creates the row above the diagram, with the help text. The buttons of the
    //lab are added to it.
    function createHelpBox() {
        const { idleHelpButtonTooltip, helpButtonCaption } = fconf.appDecor;
        sDomN.topMediaControls$ = $$.create('div')
            .addClass('top-media-controls highlight-text-disabled')
            .to(sDomN.diagramPane$);
        sDomN.helpBox$ = $$.create('div')
            .addClass('help-box')
            .to(sDomN.topMediaControls$);
        $$.create('img')
            .addClass('model-help')
            .attr('src', fconf.engineImg + '/lightbulb.svg')
            .attr('alt', 'Hover over the diagram to interact')
            .attr('title', idleHelpButtonTooltip)
            .to(sDomN.helpBox$);
        $$.create('span')
            .addClass('help-box__text')
            .html(helpButtonCaption)
            .to(sDomN.helpBox$);
    }


    //Creates the book's picture, the diagram's svg element and the legend.
    function createDiagramElements() {
        stdMod.simScene$ = $$.create('div')
            .addClass('bsl-simscene highlight-text-disabled model')
            .to(sDomN.diagramPane$);
        stdMod.simScene = stdMod.simScene$();

        stdMod.bookPicture = { dom$: $$.create('img').to(stdMod.simScene) };

        stdMod.svgScene$ = $$.createSvg('svg')
            .attr('preserveAspectRatio', 'xMidYMid meet')
            .attr('draggable', 'false')
            .to(stdMod.simScene);
        stdMod.svgScene = stdMod.svgScene$();

        if (sconf.ADD_BASES_SLIDER) {
            createBasesSlider();
        }

        stdMod.legendRoot$ = $$.create('div')
            .addClass('bsl-legend-root')
            .to(stdMod.simScene);
        if (sconf.ADD_BASES_SLIDER) {
            stdMod.legendRoot$.css('padding-bottom', '15px');
        }
    }

    //the slider that sets the number of bases in Lemmas 2, 3 and 4
    function createBasesSlider() {
        sDomN.sliderGroup$ = $$.create('div')
            .addClass('slider-group')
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
