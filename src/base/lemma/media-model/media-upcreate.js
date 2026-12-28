// Draws the diagram, or updates it, when the model or the view changes.
(function () {
    const {
        ns, haz, eachprop,
        sconf, ssF, sDomF, amode, stdMod, rg, essays,
    } = window.b$l.apptree({
        ssFExportList: {
            media_upcreate_generic,
            updatesSubessay,
        },
    });
    return;


    // This is stdMod.media_upcreate, unless the page has its own
    // (see init-sapp.js). A page adds its own drawing with the functions
    // stdMod.media_upcreate___before_basic,
    // stdMod.media_upcreate___part_of_medupcr_basic (after lines, before points)
    // and stdMod.media_upcreate___after_basic.
    function media_upcreate_generic() {
        // letters stay hidden while the book's diagram is shown;
        // a lemma's media_upcreate___before_basic may override this
        rg.allLettersAreHidden = !rg.isModelRevealed;
        stdMod.media_upcreate___before_basic?.();

        updatesSubessay();
        ssF.toogle_detectablilitySliderPoints4Tools();

        // lines need the media positions of their ends
        eachprop(sconf.pname2point, (pos, pname) => {
            rg[pname].medpos = ssF.modelToMedia(rg[pname].pos);
        });
        sconf.linesArray.forEach(namedConf => {
            const [[name, lineConf]] = Object.entries(namedConf);
            ssF.drawsConfiguredLine(name, lineConf);
        });
        stdMod.media_upcreate___part_of_medupcr_basic?.();
        ssF.drawsPoints();

        if (ssF.mediaModelInitialized) {
            stdMod.medD8D && stdMod.medD8D.updateAllDecPoints();
        }
        updatesLegend();

        stdMod.media_upcreate___after_basic?.();
        ssF.mediaModelInitialized = true;
    }


    // brings the chosen subessay, the URL and the subessay menu in step
    function updatesSubessay() {
        const essay = essays[amode.logic_phase][amode.aspect];
        const idInUrl = ns.getSubessayIdFromURL(); // 0 if none
        // the subessay in the URL stays chosen when the user switches tabs
        if (idInUrl && haz(essay.subessaysById, idInUrl)) {
            amode.subessay = idInUrl;
        }
        if (idInUrl !== amode.subessay) {
            writesSubessayToUrl(amode.subessay);
        }
        const subessay = essay.subessaysById[amode.subessay];
        sDomF.markChosenSubessay({ essay, subessay });
    }

    // the URL's parameters are separated by commas
    function writesSubessayToUrl(subessayId) {
        const param = `subessayId=${subessayId}`;
        let url = window.location.href;
        if (url.includes('subessayId=')) {
            url = url.replace(/subessayId=[^,]*/g, param);
        } else {
            url += (url.endsWith(',') ? '' : ',') + param;
        }
        window.history.replaceState({}, '', url);
    }


    // Updates the page's own legend, if it registered one with stdMod, or
    // else its legend tables. The tables of the other tabs are updated too:
    // when a tab opens, the page measures its table before drawing again.
    function updatesLegend() {
        if (haz(stdMod, 'updatesLegend')) {
            stdMod.updatesLegend();
        } else {
            Object.values(haz(rg, 'main-legend') || {}).forEach(table => {
                table?.updatesLegend?.();
            });
        }
    }
})();
