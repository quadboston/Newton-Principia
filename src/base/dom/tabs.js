/*
        vital jargon:
            groupId = "logic_phase", "aspect"
            menu tree is like:
                groupId = "logic_phase"
                              tabId = claim, proof, ...
                groupId = "aspect"
                              tabId = latin, english, video, ...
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
    sDomF.createTabs  = createTabs;
    sDomF.showChosenSubessay    = showChosenSubessay;
    sDomF.markChosenSubessay =
          markChosenSubessay;
    sDomF.createTabGroups =
          createTabGroups;
    return;


    //====================================
    // //\\ populate menu
    //      creates menu from config list,
    //      at this moment, essays are built,
    //====================================
    function createTabs(
    ) {
        ns.eachprop(sconf.asp8theor_menus, function (menu, groupId) {
            createTabGroupItems(groupId, menu,
            );
        });
        //:sets up a state and logic_phase-menu
        const choice = sconf.asp8theor_menus.logic_phase.duplicates[amode.logic_phase];
        selectTab(choice.tab, !'isByReader');

        //:sets up aspect menu
        //do only CSS job:
        const lRk = sconf.asp8theor_menus.aspect.duplicates[amode.aspect].tab;
        lRk.li$.addClass('chosen');
        lRk.shuttle$.attr('class', 'litem shuttle shuttle-'+lRk.ix);
    }
    //====================================
    // \\// populate menu
    //====================================


    function createTabGroups() {
        //group$ is one of the top-leafs of menu
        sDomN.tabGroups$ = {};

        const rotator$ = $$.create('div')
            .addClass('left-side-menu-rotator')
            .to(sDomN.essayPane$);

        ['aspect', 'logic_phase'].forEach(function (groupId) {
            sDomN.tabGroups$[groupId] = $$.create('div')
                .addClass('menu-teaf ' + groupId)
                .to(groupId === 'aspect' ? rotator$ : sDomN.essayPane$);
        });
    }


    //====================================
    // //\\ sets menu top leaf
    //====================================
    //Input: menu - contains list = array of items in submenu
    function createTabGroupItems(groupId, menu,
    ) {
        const group$ = sDomN.tabGroups$[groupId];
        //------------------------------------
        // shuttle
        //------------------------------------
        //makes shuttle non-chosen and its position undefined
        const shuttle$ = $$.create('div').addClass('litem shuttle').to(group$);
        //------------------------------------
        // builds mencat own tree
        //------------------------------------
        menu.list.forEach(function (choice, index) {
            const tabId = choice.id;
            const tab = choice.tab = {
                ix: index,
                groupId,
                tabId,
                group$,
                studylab: choice.studylab, //comes from essaion header
                caption: choice.hasOwnProperty('caption') ? choice.caption : tabId,
                shuttle$,
            };
            createTab(tab);
        });
    }
    //====================================
    // \\// sets menu top leaf
    //====================================


    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    // //\\ makes radio menu
    //WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
    /// for single tab indexed with pair (groupId, tabId),
    /// builds its togglable-menu-tab;
    /// makes tab's components button;
    function createTab(tab) {
        const groupId     = tab.groupId;   //main category: logic_phase or aspect
        const caption     = tab.caption;
        const studylab    = tab.studylab;
        const group$       = tab.group$;

        //--------------------------
        // //\\ fluid-html part
        // //\\ video-button placeholder
        //------------------------------
        ///this thing participate in creation placeholder inside
        ///logic_phase tab-tags-buttons
        const iconClass = 'videoicon-placeholder' +
            (groupId === 'aspect' ? '-aspect' : '');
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
            .addClass('decorated litem litem-'+tab.ix)
            .to(group$);
        const li$ = tab.li$ = $$
            .create('div')
            .addClass('litem litem-'+tab.ix)
            .to(group$)
            .on('mouseover', ()=>{ decor$.addClass('hovered') })
            .on('mouseleave', ()=>{ decor$.removeClass('hovered') })
            .on('click', function () {
                const update = updateURL(tab.groupId, tab.tabId)
                if (update) {
                    //:todm: it is not clear why this is required, and why flag
                    //:'chosen' is not cleared up downstream automatically
                    const mid = groupId;
                    const choice = sconf.asp8theor_menus[mid].duplicates[amode[mid]];
                        choice.tab.li$.removeClass('chosen');

                    selectTab(tab, !!'isByReader');
                }
            })
            .append([
                $$
                    .create('div')
                    .addClass('caption')
                    .append(
                        [videoPlaceholder$,
                            tab.caption$ = $$.create('span').html(caption)
                        ]
                    )
            ]);
        //-------------------------------------------------------------------
        // \\// builds clickable dom element to toggle essay-texts-menu-items
        //-------------------------------------------------------------------

        if (studylab && groupId === 'aspect') {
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
    function selectTab(tab, isByReader) {
        const tabId         = tab.tabId;
        const groupId         = tab.groupId;
        const shuttle$ = tab.shuttle$;
        const oldEssay        = essays[amode.logic_phase][amode.aspect];

        //==================================================
        // does cleanup before change
        //==================================================
        //sets menu flag
        tab.li$.removeClass('chosen');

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
        amode[groupId]    = tabId;
        const essay           = essays[amode.logic_phase][amode.aspect];
        //on page load, keeps the subessay already chosen (eg from the URL),
        //so the first layout measures what is shown; otherwise selects the
        //default, or the first essay if there is no default
        const firstSubessay   = essay.subessays[0];
        const chosenSubessay  = !isByReader &&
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
        tab.li$.addClass('chosen'); //todm redundant state-flag, but fails if omitted
        //flag to shuttle
        shuttle$.attr('class', 'litem shuttle shuttle-'+tab.ix);
        if (groupId === 'logic_phase') {
            ns.eachprop(essays[amode.logic_phase], (essay, aspId) => {
                //updates left menu caption for logic_phases with omitted aspect texts
                const choice = sconf.asp8theor_menus.aspect.duplicates[aspId];
                choice.tab.caption$.html(
                    essay.subessays[0].header.menuCaption ||
                    choice.caption //where this came from?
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
        showChosenSubessay(isByReader);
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
    function showChosenSubessay(isByReader) {
        //we need to run "media" updater because we need to update
        //archived, "sleeping", d8d past values,
        //todm ... instead the solution of updating them at "down" event
        //         will be more elagant and cause less fuss,
        if (isByReader) {
            // runs from init-sapp.js on page load
            // we need to run again here when switching tabs to update model
            ssF.in_subessay_launch____amode2lemma(isByReader);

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
    function markChosenSubessay({ essay, subessay, }) {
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
