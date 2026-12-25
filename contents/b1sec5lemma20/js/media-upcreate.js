(function () {
    var {
        ns, $$, nssvg, has, haz,
        amode, sconf, sDomF, sDomN, ssD, ssF, sData, topicColors_repo,
        rg, toreg, stdMod,
    } = window.b$l.apptree({
        stdModExportList: {
            //media_upcreate,
            media_upcreate___part_of_medupcr_basic,
        },
    });
    return;


    //=========================================================
    // //\\ updates and creates media
    //=========================================================
    function media_upcreate___part_of_medupcr_basic() { //media_upcreate()
        branches2svg();
        if (ssF.mediaModelInitialized) {
            stdMod.medD8D && stdMod.medD8D.updateAllDecPoints();
        }
        ssF.updatesLegend(); //placed into "slider"
        {
            const e = sData.polar_ell_model.e;
            let cap;
            if (e < 0.001) {
                cap = 'eccentricity 0.00 (circle)';
            } else if (e < 0.99) {
                cap = 'eccentricity ' + e.toFixed(2) + ' (ellipse)';
            } else if (e <= 1.01) {
                cap = 'eccentricity 1.00 (parabola)';
            } else {
                cap = 'eccentricity ' + e.toFixed(2) + ' (hyperbola)';
            }
            rg.a.caption = cap;
        }
        ssF.mediaModelInitialized = true;
    }

    /// updates and creates media
    function branches2svg() {
        const pem = sData.polar_ell_model;
        const brs = pem.branches
        const bN = brs.length;
        for (var ib = 0; ib < bN; ib++) {
            const br = brs[ib];
            if (has(br, 'svgel')) {
                nssvg.modelPolyline(br, bN === 1);
            } else {
                ////makes ellipse first to put point over it later
                br.parent = stdMod.svgScene;
                br['stroke-width'] = 5;
                br.stroke = ns.colorToRgba(topicColors_repo["ellipse"]);
                br.svgel = nssvg.modelPolyline(br, bN === 1);
                $$.wrap(br.svgel).addClass('tp-ellipse tostroke thickable');
            }
        }
    }
})();
