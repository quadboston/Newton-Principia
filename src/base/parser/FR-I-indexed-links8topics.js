( function () {
    var {
        sn, $$, eachprop, haz,
        sconf,
        sDomN, sDomF, ssF, ssD, exegs,
        amode, userOptions
    } = window.b$l.apptree({
        ssFExportList :
        {
            exegs__2__dom_indexedLinks_indexedTopics,
            virtualSubessayClick,
        },
    });
    ssD.subessayClickDisabled = false;
    return;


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
    function exegs__2__dom_indexedLinks_indexedTopics()
    {
        eachprop( exegs, ( logic_phaseAspects ) => {
            eachprop( logic_phaseAspects, ( exAspect ) => {
                exAspect.subexegs.forEach( ( subexeg, exegId ) => {
                    subexeg.cssCls = ' subessay-menuitem-id-' + exegId;
                    //====================================================
                    // //\\ creates subessay's doms for text and
                    //      subessay menuItem
                    //====================================================
                    if ( userOptions.shouldShowSubessayMenu(exAspect) ) {
                        subexeg.subessayCaption =
                                haz( subexeg.essayHeader, 'subessayCaption' ) ||
                                haz( subexeg.essayHeader, 'menuCaption' ) ||
                                subexeg.essayHeader.subessay;
                        subexeg.subessayMenuItem$ = $$
                          .c('div')
                          .html( subexeg.subessayCaption )
                          //... wrong wording ... not "toggler" but
                          //    "subessay-selector" === "menu-item"
                          .cls( 'subessay-toggler highlight-text-disabled' +
                            subexeg.cssCls +

                            //adds blocker till the first click,
                            //block is done via CSS,
                            ( haz( sconf,
                                'DONT_HIGHLIGHT_UNTOUCHED_SELECTED_SUBESSAY_MENU_ITEM' ) ?
                                ' user-untouched' : ''
                            )
                          )
                          .e( 'click', () => {
                                if ( ssD.subessayClickDisabled ) return;
                                //virtualSubessayClick( subexeg );<<<
                                var url = window.location.href;
                                var subessayId = subexeg.essayHeader.subessay;
                                const needsReload = isReloadNeeded(url, subessayId);
                                if ( !needsReload ) {
                                    virtualSubessayClick( subexeg );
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
                      .cls( subexeg.classStr )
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
                    subexeg.activeFrags.forEach( function ( rawActiveFrag ) {
                        if ( typeof( rawActiveFrag ) === 'object' ) {
                            eachprop( rawActiveFrag, (rawActFrValue) => {
                                ssF.fragment__collectsRawTpLinks( rawActFrValue );
                            });
                        } else {
                            //.strange why TOP_ANCH_REG_gu (with flag "g") works
                            //.and TOP_ANCH_REG_u does not
                            ssF.fragment__collectsRawTpLinks( rawActiveFrag );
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
                if ( userOptions.shouldShowSubessayMenu(exAspect)
                ) {
                    var subessayMenuContainer$ = exAspect.subessayMenuContainer$ = $$
                        .c( 'div' )
                        .cls( 'subessay-menu-container highlight-text-disabled' )
                        .to( sDomN.essaionsRoot$ )
                        ;
                    exAspect.subexegs.forEach( ( subexeg ) => {
                        subexeg.subessayMenuItem$.to( subessayMenuContainer$ );
                        $$.c('span')
                            .addClass( subexeg.cssCls )
                            .html( '<br>' )
                            .to( subessayMenuContainer$ );
                    });
                }
                ///puts bodies to the bottom
                exAspect.subexegs.forEach( ( subexeg ) => {
                    subexeg.domEl$.to( sDomN.essaionsRoot$ );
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
        //return atHyperbola ^ goingToHyperbola; // XOR: true if only one is true
    }

    ///emulates user-click and first-user-click
    function virtualSubessayClick( subexeg )
    {
        amode.subessay = subexeg.essayHeader.subessay;

        //sets state === user had seen menu-item and clicked on it
        subexeg.domEl$
            //adding this class makes subessay visible if
            //before this subessay had '.user-clicked-sensitive',
            //note: '.user-clicked-sensitive' is set in text-script,
            //the change is set in CSS
            .addClass( 'subessay-had-user-clicked' )
            ;
        //removes blocker at the first click or first
        //virtual subessay click
        subexeg.subessayMenuItem$.removeClass( 'user-untouched' ); //vestige?
        sDomF.menu2lemma( !!'amodel2app_8_extraWork' );
    }
}) ();
