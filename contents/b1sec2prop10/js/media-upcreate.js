(function () {
    var { ns, sn, $$, nsmethods, nssvg, ssF, ssD, amode, stdMod, sconf, rg, toreg, }
        = window.b$l.apptree({ stdModExportList: {
            media_upcreate___part_of_medupcr_basic,
        }, });
    return;


    //=========================================================
    // //\\ lemma custom addons
    //=========================================================
    function media_upcreate___part_of_medupcr_basic() {
        //enables curve move when dragging an entire diagram
        stdMod.createOrUpdateOrbit({});

        //=============================================================
        // //\\ tan. cir.
        //=============================================================
        var tCircleName = 'tangentCircle';
        var rgTCir = rg[tCircleName];

        var RCmedpos = ssF.modelToMedia(rg.tCircleCenter.pos);
        var RRmedpos = sconf.mod2inn_scale * rgTCir.tangentCircleRadius;

        //todo nearly bug: why create svg and set cls every time?
        rgTCir.svgel = nssvg.createsOrUpdates({
            svgel: rgTCir.svgel,
            parent: stdMod.svgScene,
            type: 'circle',
            stroke: rg.C.pcolor,
            fill: 'transparent',
            'stroke-width': sconf.PATH_WIDTH,
            cx: RCmedpos[0],
            cy: RCmedpos[1],
            r: RRmedpos,
        });
        $$.wrap(rgTCir.svgel).addClass(
            'tostroke tp-' + nsmethods.toCssIdentifier(tCircleName)
        );
        rgTCir.svgel.style.display =
            rgTCir.undisplay ? 'none' : 'block';
        //=============================================================
        // \\// tan. cir.
        //=============================================================
    }
    //=========================================================
    // \\// lemma custom addons
    //=========================================================
})();
