(function () {
const { ns, haz, haff, eachprop,
        sconf, ssF, ssD, sDomF, amode, stdMod, rg, essays, } =
      window.b$l.apptree({ ssFExportList: {
            media_upcreate_generic,
        },
    });
    return;


    //=========================================================
    // //\\ updater helper
    //      - runs every time model changes
    //=========================================================
    ///overrides lemma's stdMod.media_upcreate if missed,
    ///how? media_upcreate prevales when finalizing lemma in
    ///init_sapp: if lemma does not provide the latter, then
    ///this function takes over:
    function media_upcreate_generic() {
        // called 3x on page load (more in L2, L3, L4...?)

        // letters stay hidden while the book's diagram is shown;
        // a lemma's media_upcreate___before_basic may override this
        rg.allLettersAreHidden = !rg.detected_user_interaction_effect_DONE;
        haff(stdMod, 'media_upcreate___before_basic');

        const subessayId = ns.getSubessayIdFromURL(); // returns 0 if none

        //:updates subessay menu
        const essay = essays[amode.logic_phase][amode.aspect];
        if (subessayId && haz(essay.subessaysById, subessayId)) {
            // selected subessay persists when toggling tabs
            amode.subessay = subessayId;
        }
        // ensure url is correct and consist with amode
        if (subessayId !== amode.subessay) {
            const param = `subessayId=${amode.subessay}`;
            let url = window.location.href;
            if (url.includes('subessayId=')) {
                // Replace existing subessayId value (stop at next comma or end)
                url = url.replace(/subessayId=[^,]*/g, param);
            } else {
                // Append with a comma separator (avoid double comma)
                url = url.endsWith(',') ? url + param : url + ',' + param;
            }
            window.history.replaceState({}, '', url);
        }
        const subessay = essay.subessaysById[amode.subessay];
        sDomF.addsChosenCSSCls_to_subessay8menuSubitem({ essay, subessay })

        ssF.toogle_detectablilitySliderPoints4Tools();//"optional"
        {
            ////preliminary setting for painting lines,
            ////no points painting at this moment,
            eachprop(sconf.pname2point, (point, pname) => {
                const pointRg = rg[pname];
                pointRg.medpos = ssF.mod2inn(pointRg.pos,);
            });
        }

        ///paints default curve if no custom exists
        if (
            haz(ssD, 'repoConf') &&
            !ns.h(ssD.repoConf, 'customFunction')
        ) {
            ssF.paintsCurve({
                    mmedia: stdMod.mmedia,
                    fun: ssD.repoConf[0].fun,
                    pointsName: 'AB',
                    addToStepCount: 1,
            });
        }

        //=============================================
        // //\\ upcreates lines
        sconf.linesArray.forEach((lineConf) => {
            const lname   = Object.keys(lineConf)[0];
            ssF.str2line(lname, lineConf[lname]);
        });
        // \\// upcreates lines
        //=============================================

        haff(stdMod, 'media_upcreate___part_of_medupcr_basic');
        ssF.doPaintPoints();

        if (ssF.mediaModelInitialized) {
            stdMod.medD8D && stdMod.medD8D.updateAllDecPoints();
        }

        //**************************************************
        // //\\ note, former lemmas
        //**************************************************
        // may have create_digital_legend
        //ini ssF, so thet skip this block
        if (ns.h(stdMod, 'create_digital_legend')) {
            const tlegend = ns.haz(rg['main-legend'], amode.logic_phase);
            if (ns.h(stdMod, 'upcreate_mainLegend')) {
                ///above lines do create legend for all theoreons, this line
                ///shows only for one:
                stdMod.upcreate_mainLegend();
            } else if (tlegend) {
                tlegend.upcreate_mainLegend();
            }
        }
        //**************************************************
        // \\// note, former lemmas
        //**************************************************

        haff(stdMod, 'media_upcreate___after_basic');
        ssF.mediaModelInitialized = true;
    }
    //=========================================================
    // \\// updater helper
    //=========================================================
})();
