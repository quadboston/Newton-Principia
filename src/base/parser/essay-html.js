(function () {
    const {
        ns, $$, cssp, globalCss, eachprop, haz,
        sDomN, sDomF, ssD, ssF, essays,
        amode, userOptions
    } = window.b$l.apptree({
        ssFExportList: {
            splitsEssaysIntoFragments,
            buildsEssays,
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
    ///Splits script-of-exegesis into array of "active"-fragments.
    ///Attaches this array to exegesis.
    ///Fragments which is active is parsed into object.
    ///After this, the lowest node in essays construct is
    ///subessay = {
    ///     fragments //"physical content"
    ///     script { subessay : "text string, non-structured physical content" }
    ///
    ///     header
    ///     classStr
    ///     ...
    ///}
    ///===================================================================
    function splitsEssaysIntoFragments() {
        //will collect unique keys for aspect, logical_phase, and subessay keynames:
        const phaseIds = {};
        const aspectIds = {};
        const subessayIds = {};

        //==============================================
        // //\\ sapwns script-embedded-in-text to html
        //==============================================
        eachprop(essays, (phaseEssays, logic_phase_id) => {
            phaseIds[logic_phase_id] = true;
            eachprop(phaseEssays, (essay, aspect_id) => {
                aspectIds[aspect_id] = true;
                essay.subessays.forEach((subessay, index) => {
                    const subessayId = subessay.header.subessay;
                    subessay.classStr = 'original-text ' +
                        logic_phase_id + ' ' + aspect_id +
                        ' subessay-' + subessayId;
                    //we do assume that index are already
                    //converted to subessay "human names" where possible:
                    subessayIds[subessayId] = true;

                    //-----------------------------------------------------
                    // //\\ preliminary prepasing to extract active content
                    //-----------------------------------------------------
                    const bodySplit = subessay.script.split(ACTION_SPLITTER);

                    //Creates array of subessay.fragments.
                    //Elements of this array are atomic fragments which are either text or
                    //JSON object which sets digram2text-action.
                    //The action defines what fragment displays:
                    //the action looks for application state and by this state
                    //displays fragment's content.
                    const fragments = bodySplit.map(function (splittee) {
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
                    subessay.fragments = fragments; //obtained by ACTION_SPLITTER = /¿/
                });
            });
        });
        //==============================================
        // \\// sapwns script-embedded-in-text to html
        //==============================================
        // //\\ unhiders
        //it is made dynamic because states do depend on lemma's text
        let visibilityCss = '';
        eachprop(phaseIds, (prop, kname) => {
            visibilityCss += (visibilityCss ? ',\n' : '\n') +
            `svg.bsl--svgscene.logic_phase--${kname} .logic_phase--${kname}`;
        });
        eachprop(aspectIds, (prop, kname) => {
            visibilityCss += (visibilityCss ? ',\n' : '\n') +
            `svg.bsl--svgscene.aspect--${kname} .aspect--${kname}`;
        });
        eachprop(subessayIds, (prop, kname) => {
            visibilityCss += (visibilityCss ? ',\n' : '\n') +
            `svg.bsl--svgscene.subessay--${kname} .subessay--${kname}`;
        });
        visibilityCss = `
            /* facilitates visibility for flagged control and amode: */
            .bsl--svgscene .hidee
            {
                display : none;
    }
        ` +  visibilityCss + `
            {
                display : block;
            }`;
        ns.globalCss.update(visibilityCss);
        // \\// unhiders
    }


    ///this function needs application-model-view already created;
    ///as of this version, it is executed only once
    ///
    ///called from main.js::bgImagesAreLoaded()...
    ///
    function buildsEssays() {
        //***********************************************************
        //contains //Frag. step I.
        createsSubessaysDom();
        //***********************************************************

        //***********************************************************
        //Frag. step Ib. Colors.
        ssF.setsTopicStyles();
        ///Frag. step II. Norm. and anchor-texts and
        ///Frag. step III. Html and global-css-visib-of-active-category.
        fillsSubessaysWithText();
        //***********************************************************

        //***********************************************************
        // styles
        //-----------------------------------------------------------

        ///Frag. step IV. Text anchors.
        const { styleAnchors, linksOnPage } = ssF.setsUpTopicLinks();

        ///Frag. step V. Unhighlighted global CSS.
        ssF.addsTopicCss();
        ///Frag. step VI. Highlighted global CSS.
        ssF.addsTopicHighlightCss(linksOnPage);
        //inserts tp-highlight-machinery css into html-document
        globalCss.update(styleAnchors, 'style8afrag8media8anchors-anchors');
        //***********************************************************
    }


    ///builds
    ///         subessay.subessayCaption
    ///         subessay.menuItem$
    ///         subessay.domEl$
    ///collects collectsTopicLinks
    ///contains //Frag. step I.
    /*
        todm: dom and menu are messed with links and topics
                    link.topicIds[ tpid_lowcase ] = true;
                    sn( tpid_lowcase, l caseId2allLemTopics );
    */
    function createsSubessaysDom() {
        eachprop(essays, (phaseEssays) => {
            eachprop(phaseEssays, (essay) => {
                essay.subessays.forEach((subessay, index) => {
                    subessay.cssCls = ' subessay-menuitem-id-' + index;
                    //====================================================
                    // //\\ creates subessay's doms for text and
                    //      subessay menuItem
                    //====================================================
                    if (userOptions.shouldShowSubessayMenu(essay)) {
                        subessay.menuCaption =
                                haz(subessay.header, 'subessayCaption') ||
                                haz(subessay.header, 'menuCaption') ||
                                subessay.header.subessay;
                        subessay.menuItem$ = $$
                          .c('div')
                          .html(subessay.menuCaption)
                          //... wrong wording ... not "toggler" but
                          //    "subessay-selector" === "menu-item"
                          .cls('subessay-toggler highlight-text-disabled' +
                               subessay.cssCls)
                          .e('click', () => {
                                let url = window.location.href;
                                const subessayId = subessay.header.subessay;
                                const needsReload = isReloadNeeded(url, subessayId);
                                if (!needsReload) {
                                    choosesSubessay(subessay);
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
                    subessay.domEl$ = $$
                      .c('div')
                      .cls(subessay.classStr)
                      ;
                    subessay.domEl = subessay.domEl$();
                    //====================================================
                    // \\// creates subessay's doms for text and menuItem
                    //====================================================


                    //===========================================================
                    // //\\ does nothing for html-body
                    //===========================================================
                    ///collecting |...|..|| anchor-topics and
                    //      sn( 'delayedLinks', ssD, [] ),
                    ///subessay.fragments are obtained by ACTION_SPLITTER = /¿/
                    ///   they are non-unJSONED-active Fragment text units
                    ///fragment and text are obtained from Book
                    ///with help by ACTION_SPLITTER = /¿/
                    subessay.fragments.forEach(function (fragment) {
                        if (typeof (fragment) === 'object') {
                            eachprop(fragment, (text) => {
                                ssF.collectsTopicLinks(text);
                            });
                        } else {
                            //.strange why ALL_TOPIC_LINKS_REG (with flag "g") works
                            //.and TOPIC_LINK_REG does not
                            ssF.collectsTopicLinks(fragment);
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
                if (userOptions.shouldShowSubessayMenu(essay)
                ) {
                    const menu$ = essay.menu$ = $$
                        .c('div')
                        .cls('subessay-menu-container highlight-text-disabled')
                        .to(sDomN.essaionsRoot$)
                        ;
                    essay.subessays.forEach((subessay) => {
                        subessay.menuItem$.to(menu$);
                        $$.c('span')
                            .addClass(subessay.cssCls)
                            .html('<br>')
                            .to(menu$);
                    });
                }
                ///puts bodies to the bottom
                essay.subessays.forEach((subessay) => {
                    subessay.domEl$.to(sDomN.essaionsRoot$);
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

    function choosesSubessay(subessay) {
        amode.subessay = subessay.header.subessay;
        sDomF.menu2lemma(!!'amodel2app_8_extraWork');
    }


    ///Includes step II and III:
    ///Frag. step II. Norm. and anchor-texts and
    ///Frag. step III. Html and global-css-visib-of-active-category.
    function fillsSubessaysWithText() {
        eachprop(essays, (phaseEssays, logic_phase_id) => {
            eachprop(phaseEssays, (essay, aspect_id) => {
                essay.subessays.forEach((subessay) => {
                    subessay.built_act8stat_fragments_texts = [];

                    ///essay is comprised of fragments; active fragments
                    ///will get css-class which makes them visitble when
                    ///in some application state this class is assigned to top html-parent,
                    ///subessay.fragments are non-unJSONED-active Fragment text units,
                    subessay.fragments.forEach(function (fragment, tix) {
                        subessay.built_act8stat_fragments_texts[tix] = {
                            //text ready to be inserted in html with anchor-sripts
                            //converted to anchor text,
                            htmlReadyFragText_racks:
                                ssF.convertsTopicLinksToHtml(
                                    fragment
                                )
                        };
                    });

                    subessay.built_act8stat_fragments_texts.forEach(function (bFrag, fix) {
                        ///converts frags-texts into html
                        eachprop(bFrag.htmlReadyFragText_racks, (htmlReadyRack, fid) => {
                            addsFragmentToSubessay(
                                subessay.domEl, htmlReadyRack, fid);
                        });
                    });
                });
            });
        });
    }


    ///Frag. step III. Html and global-css-visib-of-active-category.
    ///main sub. placing prof-script-fragments-txt into html-dom$
    function addsFragmentToSubessay(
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
        //      the "has-href" class in buildsAnchor above).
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
