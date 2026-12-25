(function () {
    const {
        ns, $$,
        fapp, fconf, sconf,
        sDomF, sDomN,
        stdMod, wrkwin,
    } = window.b$l.apptree({
    });
    sDomF.creates_mainWorkspace_domRoots = creates_mainWorkspace_domRoots;
    sDomF.createsTopMediaControls = createsTopMediaControls;
    sDomF.cre_simscene8svg8legendIIslider = cre_simscene8svg8legendIIslider;
    return;


    function creates_mainWorkspace_domRoots() {
        //==============================================================
        // //\\ essay and media panes
        //==============================================================
        sDomN.essaionsRoot$ = $$.create('div')
            .addClass('bsl-text-widget leftside-menuholder')
            .to(fapp.fappRoot$);
        //: creates media superroot
        sDomN.simSScene$ = $$.create('div')
            .addClass('bsl-sim-superscene')
            .to(fapp.fappRoot$);
        //==============================================================
        // \\// essay and media panes
        //==============================================================

        sDomF.build_menu_top_leafs_placeholders();
        wrkwin.createsDivider();
    }


    function createsTopMediaControls() {
        const topMediaControls$ = sDomN.topMediaControls$ = $$.create('div')
            .addClass('top-media-controls highlight-text-disabled')
            .to(sDomN.simSScene$)
            ;
        const wwHelpOnTop$ = sDomN.helpBoxAboveMedia$ = $$.create('div')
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


    function cre_simscene8svg8legendIIslider() {
        //..........................
        // //\\ media root
        //..........................
        const simScene$ = $$
            .create('div')
            .addClass('bsl-simscene highlight-text-disabled')
            .addClass('model')
            .to(sDomN.simSScene$)
            ;
        const simScene        = simScene$();
        stdMod.simScene$ = simScene$;
        stdMod.simScene  = simScene;
        sDomN.medRoot  = simScene;
        //..........................
        // \\// media root
        //..........................

        //..........................
        // //\\ bgimage
        //      , placing it before media
        //..........................
        stdMod.imgRk = { dom$: $$.create('img').to(stdMod.simScene) };
        //..........................
        // \\// bgimage
        //..........................

        stdMod.mmedia = stdMod.svgScene =
        (stdMod.mmedia$ = stdMod.svgScen$ = stdMod.svgScene$ =
            $$.createSvg('svg')
                .attr('preserveAspectRatio', "xMidYMid meet")
                .attr('draggable', "false")
                .to(stdMod.simScene)
        )();

        if (sconf.ADD_BASES_SLIDER) {
            //l2, 3, 4 patch:
            addBasesSliderGroup();
        }

        stdMod.legendRoot$ = $$
            .create('div')
            .addClass('bsl-legend-root')
            .to(stdMod.simScene);
        if (sconf.ADD_BASES_SLIDER) {
            stdMod.legendRoot$.css('padding-bottom', '15px');
        }
    }

    function addBasesSliderGroup() {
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
