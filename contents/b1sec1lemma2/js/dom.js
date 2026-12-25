(function () {
    var { sn, $$, fapp, fconf, sDomF, sDomN, ssF, stdMod, amode, }
        = window.b$l.apptree({ setModule, });
    var stdL2   = sn('stdL2', fapp);
    var gui     = sn('gui', stdL2);
    var guicon  = sn('guiConstruct', gui);
    return;


    function setModule() {
        Object.assign(ssF,
        {
            continue_create_8_prepopulate_svg,
        });
        Object.assign(guicon,
        {
            constructsCurve8Area,
        });
    }


    function constructsCurve8Area(dr) {
        var svg = stdMod.svgScene$.attr('id', 'illus')();
        dr.curve_pre$ = $$.createSvg('polyline')
            .attr('class', "outline-cls")
            .css('stroke', 'red')
            .to(svg);
        dr.curve_past$ = $$.createSvg('polyline')
            .attr('class', "outline-cls")
            .css('stroke', 'red')
            .to(svg);

        const lowname = stdMod.generateCurveName?.(dr);
        const classCurve = lowname ? `tp-${lowname} ` : "";
        dr.curve_middle$ = $$.createSvg('polyline')
            .attr('class', classCurve + "tp-figure-color tp-curve figure" +
                ` outline-cls tostroke`)
            .to(svg);

        dr.figureInternalArea$ = $$.createSvg('polyline')
            .attr('class', "tp-figure-area tofill hidden tohidden")
            .to(svg);
        dr.figureInternalArea = dr.figureInternalArea$();
    }


    function continue_create_8_prepopulate_svg(dr) {
        var svg = stdMod.svgScene$.attr('id', 'illus')();

        //====================================================================
        // //\\ paints preliminary elements
        //====================================================================
        //creates "shallow axis line" (line that extends entire base of figure)
        dr.baseAxis = $$.createSvg('line')
            .attr('class', "tp-figure-color tp-base figure outline-cls tostroke")
            .to(svg)
            ();
        //====================================================================
        // \\// paints preliminary elements
        //====================================================================
    }
})();
