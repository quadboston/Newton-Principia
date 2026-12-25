// Draws the diagram, or updates it, when the model or the view changes.
(function () {
    const {
        ns, haz, haff, eachprop,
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
        rg.allLettersAreHidden = !rg.detected_user_interaction_effect_DONE;
        haff(stdMod, 'media_upcreate___before_basic');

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
        haff(stdMod, 'media_upcreate___part_of_medupcr_basic');
        ssF.drawsPoints();

        if (ssF.mediaModelInitialized) {
            stdMod.medD8D && stdMod.medD8D.updateAllDecPoints();
        }
        updatesLegend();

        haff(stdMod, 'media_upcreate___after_basic');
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
        sDomF.addsChosenCSSCls_to_subessay8menuSubitem({ essay, subessay });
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


    // Updates the legend of a page which registered it with stdMod.
    // Other pages update theirs from their own code.
    function updatesLegend() {
        if (haz(stdMod, 'updatesLegend')) {
            stdMod.updatesLegend();
        } else {
            haz(rg['main-legend'], amode.logic_phase)?.updatesLegend();
        }
    }
})();
