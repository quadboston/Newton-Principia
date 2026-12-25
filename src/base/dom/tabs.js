/*
        vital jargon:
            mcat_id = "logic_phase", "aspect"
            menu tree is like:
                mcat_id = "logic_phase"
                              scat_id = claim, proof, ...
                mcat_id = "aspect"
                              scat_id = latin, english, video, ...
*/


(function () {
    const {
        ns, $$,
        sconf,
        fapp,
        ssF,
        sDomF, sDomN,
        stdMod, amode,
        wrkwin,
        essays,
        userOptions
    } = window.b$l.apptree({
    });
    sDomF.populateMenu  = populateMenu;
    sDomF.menu2lemma    = menu2lemma;
    sDomF.addsChosenCSSCls_to_subessay8menuSubitem =
          addsChosenCSSCls_to_subessay8menuSubitem;
    sDomF.build_menu_top_leafs_placeholders =
          build_menu_top_leafs_placeholders;
    return;


    //====================================
    // //\\ populate menu
    //      creates menu from config list,
    //      at this moment, essays are built,
    //====================================
    function populateMenu(
    ) {
        ns.eachprop(sconf.asp8theor_menus, function (subcatsMenu, mcat_id) {
            build_teaf__localfun(mcat_id, subcatsMenu,
            );
        });
        //:sets up a state and logic_phase-menu
        const submItem = sconf.asp8theor_menus.logic_phase.duplicates[amode.logic_phase];
        do_select_leaf__localfun(submItem.leafRk, !'amodel2app_8_extraWork');

        //:sets up aspect menu
        //do only CSS job:
        const lRk = sconf.asp8theor_menus.aspect.duplicates[amode.aspect].leafRk;
        lRk.li$.addClass('chosen');
        lRk.decorOfShuttle$.attr('class', 'litem shuttle shuttle-'+lRk.ix);
    }
    //====================================
    // \\// populate menu
    //====================================


    function build_menu_top_leafs_placeholders() {
        //teaf$ is one of the top-leafs of menu
        sDomN.teafs$ = {};

        const leftSide_menuRotator$ = $$.create('div')
            .addClass('left-side-menu-rotator')
            .to(sDomN.essaionsRoot$);

        ['aspect', 'logic_phase'].forEach(function (mcat_id) {
            sDomN.teafs$[mcat_id] = $$.create('div')
                .addClass('menu-teaf ' + mcat_id)
                .to(mcat_id === 'aspect' ? leftSide_menuRotator$ : sDomN.essaionsRoot$);
        });
    }


    //====================================
    // //\\ sets menu top leaf
    //====================================
    //Input: subcatsMenu - contains list = array of items in submenu
    function build_teaf__localfun(mcat_id, subcatsMenu,
    ) {
        const teaf$ = sDomN.teafs$[mcat_id];
        //------------------------------------
        // shuttle
        //------------------------------------
        //makes shuttle non-chosen and its position undefined
        const decorOfShuttle$ = $$.create('div').addClass('litem shuttle').to(teaf$);
        //------------------------------------
        // builds mencat own tree
        //------------------------------------
        subcatsMenu.list.forEach(function (mitem, mitemIx) {
            const scat_id = mitem.id;
            const leafRk = mitem.leafRk = {
                ix: mitemIx,
                mcat_id,
                scat_id,
                teaf$,
                studylab: mitem.studylab, //comes from essaion header
                caption: mitem.hasOwnProperty('caption') ? mitem.caption : scat_id,
                decorOfShuttle$,
            };
            make_menu_leaf__onceLocFun(leafRk);
        });
    }
    //====================================
    // \\// sets menu top leaf
    //====================================


    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    // //\\ makes radio menu
    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    /// for single leafRk indexed with pair (mcat_id, scat_id),
    /// builds its togglable-menu-tab;
    /// makes tab's components button;
    function make_menu_leaf__onceLocFun(leafRk) {
        const mcat_id     = leafRk.mcat_id;   //main category: logic_phase or aspect
        const caption     = leafRk.caption;
        const studylab    = leafRk.studylab;
        const teaf$       = leafRk.teaf$;

        //--------------------------
        // //\\ fluid-html part
        // //\\ video-button placeholder
        //------------------------------
        ///this thing participate in creation placeholder inside
        ///logic_phase tab-tags-buttons
        const iconClass = 'videoicon-placeholder' +
            (mcat_id === 'aspect' ? '-aspect' : '');
        const videoPlaceholder$ = $$
            .create('div')
            .addClass(iconClass)
            .css('display', 'inline-block')
            .css('position', 'relative')
            .css('top', '2px')
            .css('padding-right', '4%')
            .css('padding-left', '0%')
            .css('height', '10px');
        //------------------------------
        // \\// video-button placeholder
        // \\// fluid-html part
        //--------------------------

        //-------------------------------------------------------------------
        // //\\ builds clickable dom element to toggle essay-texts-menu-items
        //-------------------------------------------------------------------
        const decor$ = $$.create('div')
            .addClass('decorated litem litem-'+leafRk.ix)
            .to(teaf$);
        const li$ = leafRk.li$ = $$
            .create('div')
            .addClass('litem litem-'+leafRk.ix)
            .to(teaf$)
            .on('mouseover', ()=>{ decor$.addClass('hovered') })
            .on('mouseleave', ()=>{ decor$.removeClass('hovered') })
            .on('click', function () {
                const update = updateURL(leafRk.mcat_id, leafRk.scat_id)
                if (update) {
                    //:todm: it is not clear why this is required, and why flag
                    //:'chosen' is not cleared up downstream automatically
                    const mid = mcat_id;
                    const submItem = sconf.asp8theor_menus[mid].duplicates[amode[mid]];
                        submItem.leafRk.li$.removeClass('chosen');

                    do_select_leaf__localfun(leafRk, !!'amodel2app_8_extraWork');
                }
            })
            .append([
                $$
                    .create('div')
                    .addClass('caption')
                    .append(
                        [videoPlaceholder$,
                            leafRk.mItemCaptionHtml$ = $$.create('span').html(caption)
                        ]
                    )
            ]);
        //-------------------------------------------------------------------
        // \\// builds clickable dom element to toggle essay-texts-menu-items
        //-------------------------------------------------------------------

        if (studylab && mcat_id === 'aspect') {
            li$.addClass('studylab');
        }
    }
    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    // \\// makes radio menu
    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW

    function updateURL(mcat, scat) {
        const currentUrl = window.location.href;
        const url = new URL(currentUrl);
        const confParam = url.searchParams.get("conf");

        const params = {};
        if (confParam) {
            confParam.split(",").forEach(pair => {
                const [key, value] = pair.split("=");
                params[key] = value;
            });
        }

        if (mcat === 'logic_phase') { // horizontal tabs
            if (params["logic_phaseId"] !== scat) {
                params["logic_phaseId"] = scat;
            } else {
                return false; // do not update model if we haven't actually switched tabs
            }
        } else if (mcat === 'aspect') { // vertcial tabs
            params["aspectId"] = scat;
        } else {
            // todo: are there more?
            console.log('unhandled: ' + mcat + ' ' + scat);
        }

        // Rebuild the conf string
        const newConf = Object.entries(params)
        .map(([key, value]) => `${key}=${value}`)
        .join(",");

        // Construct the new URL
        const newUrl = `${url.origin}${url.pathname}?conf=${newConf}`;

        // Update the browser URL without reload
        window.history.replaceState({}, "", newUrl);

        return true; // indicates the model should be updated
    }

    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    // //\\ does select menu-leaf
    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    function do_select_leaf__localfun(leafRk, amodel2app_8_extraWork) {
        const scat_id         = leafRk.scat_id;
        const mcat_id         = leafRk.mcat_id;
        const decorOfShuttle$ = leafRk.decorOfShuttle$;
        const oldEssay        = essays[amode.logic_phase][amode.aspect];

        //==================================================
        // does cleanup before change
        //==================================================
        //sets menu flag
        leafRk.li$.removeClass('chosen');

        //sets fappRoot flags
        fapp.fappRoot$.removeClass('logic_phase--' + amode.logic_phase +
            ' aspect--' + amode.aspect);
        //sets content-text visibility
        if (userOptions.shouldShowSubessayMenu(oldEssay)) {
            oldEssay.menu$.removeClass('chosen');
        }
        oldEssay.subessays.forEach(subessay => {
            //book's text
            subessay.domEl$.removeClass('chosen');
            (userOptions.shouldShowSubessayMenu(oldEssay)) &&
              subessay.menuItem$.removeClass('chosen');
        });


        //**************************************************************
        //**************************************************************
        // //\\ makes model change
        //**************************************************************
        //**************************************************************
        amode[mcat_id]    = scat_id;
        const essay           = essays[amode.logic_phase][amode.aspect];
        //on page load, keeps the subessay already chosen (eg from the URL),
        //so the first layout measures what is shown; otherwise selects the
        //default, or the first essay if there is no default
        const firstSubessay   = essay.subessays[0];
        const chosenSubessay  = !amodel2app_8_extraWork &&
                              ns.haz(essay.subessaysById, amode.subessay);
        const subessay        = chosenSubessay || essay.defaultSubessay ||
                              firstSubessay;
        amode.subessay      = subessay.id;
        //**************************************************************
        //**************************************************************
        // \\// makes model change
        //**************************************************************
        //**************************************************************


        //==================================================
        // //\\ spawns changes
        //==================================================
        //flag to root
        fapp.fappRoot$.addClass(
            'logic_phase--' + amode.logic_phase + ' aspect--' + amode.aspect
        );

        //flag to content-text-components
        if (userOptions.shouldShowSubessayMenu(essay)) {
            //vital: makes an entire subessays-menu visible ...
            //       misleading wording "chosen"
            essay.menu$.addClass('chosen');

            essay.subessays.forEach(subessay => {
                subessay.menuItem$.addClass('chosen');
            });
        } else {
            //adds 'chosen' to book's text
            firstSubessay.domEl$.addClass('chosen');
        }

        //flag to menu
        //menu "button"
        leafRk.li$.addClass('chosen'); //todm redundant state-flag, but fails if omitted
        //flag to shuttle
        decorOfShuttle$.attr('class', 'litem shuttle shuttle-'+leafRk.ix);
        if (mcat_id === 'logic_phase') {
            ns.eachprop(essays[amode.logic_phase], (essay, aspId) => {
                //updates left menu caption for logic_phases with omitted aspect texts
                const menItem = sconf.asp8theor_menus.aspect.duplicates[aspId];
                menItem.leafRk.mItemCaptionHtml$.html(
                    essay.subessays[0].header.menuCaption ||
                    menItem.caption //where this came from?
                                    // ... where theoreon caption comes?
                                    // ... theoreonCaption ?
                );
            });
        }

        //==================================================
        // updates app and ...
        //==================================================


        ///=========================================================
        /// establishes amodel state if lemma is ready for it
        ///=========================================================
        menu2lemma(amodel2app_8_extraWork);
        //==================================================
        // \\// spawns changes
        //==================================================
    }
    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    // \\// does select menu-leaf
    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW


    ///this happens only on 2 click events(ver Dec10,2020)
    ///one click is for top-text-menu?,
    ///second click is for submenu,
    ///param = false on initial page load, true on tab switch
    function menu2lemma(amodel2app_8_extraWork) {
        //we need to run "media" updater because we need to update
        //archived, "sleeping", d8d past values,
        //todm ... instead the solution of updating them at "down" event
        //         will be more elagant and cause less fuss,
        if (amodel2app_8_extraWork) {
            // runs from init-sapp.js on page load
            // we need to run again here when switching tabs to update model
            ssF.in_subessay_launch____amode2lemma(amodel2app_8_extraWork);

            stdMod.sliders_value2pos?.();

            //Tab (text or video) changed so load the following.
            wrkwin.loadsDividerPosition();

            //.todm code proliferation ... model runs twice?
            wrkwin.laysOutPage();

            // laysOutPage draws the diagram a moment later; drawing it now
            // keeps the old diagram from showing in the new tab
            stdMod.media_upcreate();
        }
    }

    //reveals subessay in menu and in text
    function addsChosenCSSCls_to_subessay8menuSubitem({ essay, subessay, }) {
        essay.subessays.forEach(subessay => {
            subessay.domEl$.removeClass('chosen');
            if (userOptions.shouldShowSubessayMenu(essay)) {
                subessay.menuItem$.removeClass('subexeg-toggler-chosen');
            }
        });
        subessay.domEl$.addClass('chosen');
        if (userOptions.shouldShowSubessayMenu(essay)) {
            subessay.menuItem$.addClass('subexeg-toggler-chosen');
        }
    }
})();
