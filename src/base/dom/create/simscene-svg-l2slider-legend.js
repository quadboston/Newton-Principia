(function () {
    const { $$, stdMod, sconf, sDomF, sDomN, }
        = window.b$l.apptree({ });
    sDomF.cre_simscene8svg8legendIIslider = cre_simscene8svg8legendIIslider;
    return;


    function cre_simscene8svg8legendIIslider() {
        //..........................
        // //\\ media root
        //..........................
        var simScene$ = $$
            .create('div')
            .addClass('bsl-simscene highlight-text-disabled')
            .addClass('model')
            .to(sDomN.simSScene$)
            ;
        var simScene        = simScene$();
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
