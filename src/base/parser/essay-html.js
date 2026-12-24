(function () {
    const {
        ns, $$, cssp, globalCss, eachprop, haz,
        sDomN, sDomF, ssD, ssF, exegs,
        amode, userOptions
    } = window.b$l.apptree({
        ssFExportList: {
            exegs_2_frags,
            frags__2__dom_css_mjax_tpanchors,
        },
    });


    //*************************************************
    //todm: buggy
    //      1.Spanish forbidden, 2.non-reliable parsing
    const ACTION_SPLITTER = /¿/g;

    const ACTION_INDICATOR = '?';
    //*************************************************
    return;


    ///===================================================================
    ///Splits bodyscript-of-exegesis into array of "active"-fragments.
    ///Attaches this array to exegesis.
    ///Fragments which is active is parsed into object.
    ///After this, the lowest node in exegs construct is
    ///subexeg = {
    ///     activeFrags //"physical content"
    ///     bodyscript { subessay : "text string, non-structured physical content" }
    ///
    ///     essayHeader
    ///     classStr
    ///     ...
    ///}
    ///===================================================================
    function exegs_2_frags() {
        //will collect unique keys for aspect, logical_phase, and subessay keynames:
        const allTkeys = {};
        const allAkeys = {};
        const allSkeys = {};

        //==============================================
        // //\\ sapwns script-embedded-in-text to html
        //==============================================
        eachprop(exegs, (logic_phaseAspects, logic_phase_id) => {
            allTkeys[logic_phase_id] = true;
            eachprop(logic_phaseAspects, (exAspect, aspect_id) => {
                allAkeys[aspect_id] = true;
                exAspect.subexegs.forEach((subexeg, exegId) => {
                    const subessay = subexeg.essayHeader.subessay;
                    subexeg.classStr = 'original-text ' +
                        logic_phase_id + ' ' + aspect_id +
                        ' subessay-' + subessay;
                    //we do assume that exegId are already
                    //converted to subessay "human names" where possible:
                    allSkeys[subessay] = true;

                    //-----------------------------------------------------
                    // //\\ preliminary prepasing to extract active content
                    //-----------------------------------------------------
                    const bodySplit = subexeg.bodyscript.split(ACTION_SPLITTER);

                    //Creates array of subexeg.activeFrags.
                    //Elements of this array are atomic fragments which are either text or
                    //JSON object which sets digram2text-action.
                    //The action defines what fragment displays:
                    //the action looks for application state and by this state
                    //displays fragment's content.
                    const activeFrags = bodySplit.map(function (splittee) {
                        if (splittee.indexOf(ACTION_INDICATOR) === 0) {
                            return JSON.parse(splittee.substring(1));
                        } else {
                            return splittee;
                        }
                    });
                    //-----------------------------------------------------
                    // \\// preliminary prepasing to extract active content
                    //-----------------------------------------------------

                    //array of JS-objects or strings of active Fragment text units
                    subexeg.activeFrags = activeFrags; //obtained by ACTION_SPLITTER = /¿/
                });
            });
        });
        //==============================================
        // \\// sapwns script-embedded-in-text to html
        //==============================================
        // //\\ unhiders
        //it is made dynamic because states do depend on lemma's text
        let hideeCss = '';
        eachprop(allTkeys, (prop, kname) => {
            hideeCss += (hideeCss ? ',\n' : '\n') +
            `svg.bsl--svgscene.logic_phase--${kname} .logic_phase--${kname}`;
        });
        eachprop(allAkeys, (prop, kname) => {
            hideeCss += (hideeCss ? ',\n' : '\n') +
            `svg.bsl--svgscene.aspect--${kname} .aspect--${kname}`;
        });
        eachprop(allSkeys, (prop, kname) => {
            hideeCss += (hideeCss ? ',\n' : '\n') +
            `svg.bsl--svgscene.subessay--${kname} .subessay--${kname}`;
        });
        hideeCss = `
            /* facilitates visibility for flagged control and amode: */
            .bsl--svgscene .hidee
            {
                display : none;
    }
        ` +  hideeCss + `
            {
                display : block;
            }`;
        ns.globalCss.update(hideeCss);
        // \\// unhiders
    }


    ///this function needs application-model-view already created;
    ///as of this version, it is executed only once
    ///
    ///called from main.js::bgImagesAreLoaded()...
    ///
    function frags__2__dom_css_mjax_tpanchors() {
        //***********************************************************
        //contains //Frag. step I.
        exegs__2__dom_indexedLinks_indexedTopics();
        //***********************************************************

        //***********************************************************
        //Frag. step Ib. Colors.
        ssF.lowtpid__2__glocss8anchorRack();
        ///Frag. step II. Norm. and anchor-texts and
        ///Frag. step III. Html and global-css-visib-of-active-category.
        exegs__2__tpAn8dom8css8mjax();
        //***********************************************************

        //***********************************************************
        // styles
        //-----------------------------------------------------------

        ///Frag. step IV. Text anchors.
        const { styleAnchors, nextTplinks } = ssF.topics_anchor_css();

        ///Frag. step V. Unhighlighted global CSS.
        ssF.v2_topics_2_unhighCss();
        ///Frag. step VI. Highlighted global CSS.
        ssF.v2_tplinks_2_highlightCss(nextTplinks);
        //inserts tp-highlight-machinery css into html-document
        globalCss.update(styleAnchors, 'style8afrag8media8anchors-anchors');
        //***********************************************************
    }


    ///builds
    ///         subexeg.subessayCaption
    ///         subexeg.subessayMenuItem$
    ///         subexeg.domEl$
    ///collects fragment__collectsRawTpLinks
    ///contains //Frag. step I.
    /*
        todm: dom and menu are messed with links and topics
                    anrack.tpid2true[ tpid_lowcase ] = true;
                    sn( tpid_lowcase, l caseId2allLemTopics );
    */
    function exegs__2__dom_indexedLinks_indexedTopics() {
        eachprop(exegs, (logic_phaseAspects) => {
            eachprop(logic_phaseAspects, (exAspect) => {
                exAspect.subexegs.forEach((subexeg, exegId) => {
                    subexeg.cssCls = ' subessay-menuitem-id-' + exegId;
                    //====================================================
                    // //\\ creates subessay's doms for text and
                    //      subessay menuItem
                    //====================================================
                    if (userOptions.shouldShowSubessayMenu(exAspect)) {
                        subexeg.subessayCaption =
                                haz(subexeg.essayHeader, 'subessayCaption') ||
                                haz(subexeg.essayHeader, 'menuCaption') ||
                                subexeg.essayHeader.subessay;
                        subexeg.subessayMenuItem$ = $$
                          .c('div')
                          .html(subexeg.subessayCaption)
                          //... wrong wording ... not "toggler" but
                          //    "subessay-selector" === "menu-item"
                          .cls('subessay-toggler highlight-text-disabled' +
                               subexeg.cssCls)
                          .e('click', () => {
                                let url = window.location.href;
                                const subessayId = subexeg.essayHeader.subessay;
                                const needsReload = isReloadNeeded(url, subessayId);
                                if (!needsReload) {
                                    virtualSubessayClick(subexeg);
                                }
                                const match = url.includes('subessayId=');
                                if (match) {
                                    url = url.replace(/subessayId=[^,]*/, `subessayId=${subessayId}`);
                                } else {
                                    url += `,subessayId=${subessayId}`;
                                }
                                if (needsReload) {
                                    window.location.href = url;
                                } else {
                                    // Update the browser URL without reload
                                    window.history.replaceState({}, "", url);
                                }
                          })
                          ;
                    }
                    subexeg.domEl$ = $$
                      .c('div')
                      .cls(subexeg.classStr)
                      ;
                    subexeg.domEl = subexeg.domEl$();
                    //====================================================
                    // \\// creates subessay's doms for text and menuItem
                    //====================================================


                    //===========================================================
                    // //\\ does nothing for html-body
                    //===========================================================
                    ///collecting |...|..|| anchor-topics and
                    //      sn( 'collectedDelayedLinks', ssD, [] ),
                    ///subexeg.activeFrags are obtained by ACTION_SPLITTER = /¿/
                    ///   they are non-unJSONED-active Fragment text units
                    ///rawActiveFrag and rawActFrValue are obtained from Book
                    ///with help by ACTION_SPLITTER = /¿/
                    subexeg.activeFrags.forEach(function (rawActiveFrag) {
                        if (typeof (rawActiveFrag) === 'object') {
                            eachprop(rawActiveFrag, (rawActFrValue) => {
                                ssF.fragment__collectsRawTpLinks(rawActFrValue);
                            });
                        } else {
                            //.strange why TOP_ANCH_REG_gu (with flag "g") works
                            //.and TOP_ANCH_REG_u does not
                            ssF.fragment__collectsRawTpLinks(rawActiveFrag);
                        }
                    });
                    //===========================================================
                    // \\// does nothing for html-body
                    //===========================================================
                });

                //************************************************************
                // //\\ here page content place holder do inject into html,
                //      NO HTML-content yet created and injected,
                //      this does not mangage their visibility,
                //      lemma-master-menu and toggler click do manage
                //      this visibility,
                //************************************************************
                ///puts togglers on top
                if (userOptions.shouldShowSubessayMenu(exAspect)
                ) {
                    const subessayMenuContainer$ = exAspect.subessayMenuContainer$ = $$
                        .c('div')
                        .cls('subessay-menu-container highlight-text-disabled')
                        .to(sDomN.essaionsRoot$)
                        ;
                    exAspect.subexegs.forEach((subexeg) => {
                        subexeg.subessayMenuItem$.to(subessayMenuContainer$);
                        $$.c('span')
                            .addClass(subexeg.cssCls)
                            .html('<br>')
                            .to(subessayMenuContainer$);
                    });
                }
                ///puts bodies to the bottom
                exAspect.subexegs.forEach((subexeg) => {
                    subexeg.domEl$.to(sDomN.essaionsRoot$);
                });
                //************************************************************
                // \\// here page content injects into html for the first time
                //************************************************************
            });
        });
    }

    function isReloadNeeded(url, subessayId) {
        if (!url.includes('glossary') && !url.includes('conics')) {
            return false; // No reload needed if not in glossary
        }
        const atHyperbola = url.includes('hyperbola');
        const goingToHyperbola = subessayId.includes('hyperbola');
        const atParabola = url.includes('parabola');
        const goingToParabola = subessayId.includes('parabola');
        const atEllipse = !atHyperbola && !atParabola;
        const goingToEllipse = !goingToHyperbola && !goingToParabola;
        return !(atHyperbola && goingToHyperbola) &&
               !(atParabola && goingToParabola) &&
               !(atEllipse && goingToEllipse);
    }

    function virtualSubessayClick(subexeg) {
        amode.subessay = subexeg.essayHeader.subessay;
        sDomF.menu2lemma(!!'amodel2app_8_extraWork');
    }


    ///Includes step II and III:
    ///Frag. step II. Norm. and anchor-texts and
    ///Frag. step III. Html and global-css-visib-of-active-category.
    function exegs__2__tpAn8dom8css8mjax() {
        eachprop(exegs, (logic_phaseAspects, mcat_id) => {
            eachprop(logic_phaseAspects, (exAspect, scat_id) => {
                exAspect.subexegs.forEach((subexeg) => {
                    subexeg.built_act8stat_fragments_texts = [];

                    ///essay is comprised of fragments; active fragments
                    ///will get css-class which makes them visitble when
                    ///in some application state this class is assigned to top html-parent,
                    ///subexeg.activeFrags are non-unJSONED-active Fragment text units,
                    subexeg.activeFrags.forEach(function (rawActiveFrag, tix) {
                        subexeg.built_act8stat_fragments_texts[tix] = {
                            //text ready to be inserted in html with anchor-sripts
                            //converted to anchor text,
                            htmlReadyFragText_racks:
                                ssF.rawFragments2htmlText(
                                    rawActiveFrag
                                )
                        };
                    });

                    subexeg.built_act8stat_fragments_texts.forEach(function (bFrag, fix) {
                        ///converts frags-texts into html
                        eachprop(bFrag.htmlReadyFragText_racks, (htmlReadyRack, fid) => {
                            builtFrags_2_dom8mj(
                                subexeg.domEl, htmlReadyRack, fid);
                        });
                    });
                });
            });
        });
    }


    ///Frag. step III. Html and global-css-visib-of-active-category.
    ///main sub. placing prof-script-fragments-txt into html-dom$
    function builtFrags_2_dom8mj(
        parentDomEl,

        //rack for placeholder dom$, rack must already contain text
        bFrag,

        fid,    //fragment category:
                //"static" or any custom key: "left", "right", ...
    ) {
        //*******************************************************
        //.here page content injects into html for the first time
        //*******************************************************
        const domId = 'active-' + fid;
        const styleId = domId + '-style';
        bFrag.dom$ = $$.c('div')
            .cls(domId + ' exeg-frag')
            .html(bFrag.fragBody)
            .to(parentDomEl)
            ;

        //-------------------------------------------------------
        // //\\ sets global css-machinery for reverse-user-action
        //      ===from-media---to---text
        //      ===user-action-in-media ---> to book-text
        //-------------------------------------------------------
        globalCss.updateIfKeyDifferent(`
                .${cssp}-text-widget.active-${fid} .active-${fid} {
                    display : inline;
                }
            `,
            styleId,
        );
        //-------------------------------------------------------
        // \\// sets css-machinery for reverse-action
        //-------------------------------------------------------

        //-------------------------------------------------------
        // //\\ sets global css for real-link topic-anchors
        //      (anchors that also carry *href*URL, marked with
        //      the "has-href" class in replWithAnchor above).
        //      no underline at rest, underline on hover/focus,
        //      so readers can tell which highlighted terms are
        //      also clickable links, vs. highlight-only ones.
        //      fixed (non-fid) key: only needs to be set once.
        //-------------------------------------------------------
        globalCss.updateIfKeyDifferent(`
                .${cssp}-text-widget a.has-href {
                    text-decoration : none;
                }
                .${cssp}-text-widget a.has-href:hover,
                .${cssp}-text-widget a.has-href:focus-visible {
                    text-decoration : underline;
                }
            `,
            'has-href-style',
        );
        //-------------------------------------------------------
        // \\// sets global css for real-link topic-anchors
        //-------------------------------------------------------

        //-----------------------------------------------------------------------
        // //\\ inserts book-references in DOM if professor did specify in text,
        //      ... by html-attribute "book-reference-id"
        //-----------------------------------------------------------------------
        const breferences = bFrag.dom$().querySelectorAll('[book-reference-id]');
        breferences.forEach(sel => {
            const skey = sel.getAttribute('book-reference-id');
            const ref = haz(ssD.bookReferences, skey);
            if (ref) {
                sel.innerHTML = ref + sel.innerHTML;
                const cssText = haz(ssD.bookReferences, skey + '---inline-style');
                if (cssText) {
                    sel.style.cssText = cssText;
                }
            }
        });
        //-----------------------------------------------------------------------
        // \\// inserts book-references in DOM
        //-----------------------------------------------------------------------
    }
})();
