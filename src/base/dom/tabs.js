//The tabs around the essay. There are two groups of them:
//  "logic_phase", along the top: Theorem, Proof, ...
//  "aspect", along the left: English, Latin, ...
//Each pair of a logic_phase and an aspect has its own essay. An essay may be
//divided into subessays, which have a menu of their own.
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
    } = window.b$l.apptree({
    });
    sDomF.createTabGroups = createTabGroups;
    sDomF.createTabs = createTabs;
    sDomF.showChosenSubessay = showChosenSubessay;
    sDomF.markChosenSubessay = markChosenSubessay;
    return;


    //Creates the empty groups, before the essays are loaded.
    function createTabGroups() {
        const rotator$ = $$.create('div')
            .addClass('left-side-menu-rotator')
            .to(sDomN.essayPane$);
        sDomN.tabGroups$ = {
            aspect: createTabGroup('aspect', rotator$),
            logic_phase: createTabGroup('logic_phase', sDomN.essayPane$),
        };
    }

    function createTabGroup(groupId, parent$) {
        return $$.create('div')
            .addClass('menu-teaf ' + groupId)
            .to(parent$);
    }


    //Fills the groups with the tabs of the loaded essays, and selects the
    //tabs given in the page's address.
    function createTabs() {
        ns.eachprop(sconf.asp8theor_menus, (menu, groupId) => {
            const group$ = sDomN.tabGroups$[groupId];
            //the highlight that slides to the selected tab
            const shuttle$ = $$.create('div').addClass('litem shuttle').to(group$);
            menu.list.forEach((choice, index) => {
                choice.tab = createTab({ choice, index, groupId, group$, shuttle$ });
            });
        });
        selectTab(selectedTab('logic_phase'), 'keepsSubessay');
        markSelectedTab(selectedTab('aspect'));
    }

    function createTab({ choice, index, groupId, group$, shuttle$ }) {
        const tab = { index, groupId, id: choice.id, shuttle$ };

        //an empty box, which places the caption in the tab
        const spacer$ = $$.create('div')
            .addClass('videoicon-placeholder' + (groupId === 'aspect' ? '-aspect' : ''))
            .css('display', 'inline-block')
            .css('position', 'relative')
            .css('top', '2px')
            .css('padding-right', '4%')
            .css('padding-left', '0%')
            .css('height', '10px');
        tab.caption$ = $$.create('span').html(choice.caption ?? choice.id);

        const decoration$ = $$.create('div')
            .addClass('decorated litem litem-' + index)
            .to(group$);
        tab.dom$ = $$.create('div')
            .addClass('litem litem-' + index)
            .to(group$)
            .on('mouseover', () => { decoration$.addClass('hovered'); })
            .on('mouseleave', () => { decoration$.removeClass('hovered'); })
            .on('click', () => {
                //a click on the selected top tab does nothing
                if (groupId === 'logic_phase' && urlOptions()[groupId + 'Id'] === tab.id) {
                    return;
                }
                putTabInUrl(tab);
                selectTab(tab);
                showChosenSubessay();
            })
            .append($$.create('div')
                .addClass('caption')
                .append([spacer$, tab.caption$])
            );

        //shown only while the lab is open
        if (choice.studylab && groupId === 'aspect') {
            tab.dom$.addClass('studylab');
        }
        return tab;
    }


    function selectedTab(groupId) {
        return sconf.asp8theor_menus[groupId].duplicates[amode[groupId]].tab;
    }

    function markSelectedTab(tab) {
        tab.dom$.addClass('chosen');
        tab.shuttle$.attr('class', 'litem shuttle shuttle-' + tab.index);
    }


    //Reads the options in the page's address, such as
    //?conf=sappId=b1sec2prop6,logic_phaseId=proof
    function urlOptions() {
        const conf = new URL(window.location.href).searchParams.get('conf');
        return conf ? Object.fromEntries(conf.split(',').map(pair => pair.split('='))) : {};
    }

    function putTabInUrl({ groupId, id }) {
        const { origin, pathname } = window.location;
        const conf = Object.entries({ ...urlOptions(), [groupId + 'Id']: id })
            .map(([key, value]) => `${key}=${value}`)
            .join(',');
        window.history.replaceState({}, '', `${origin}${pathname}?conf=${conf}`);
    }


    //Selects the tab and one of the subessays of its essay: the default one,
    //or else the first. When the page loads, "keepsSubessay" keeps the
    //subessay given in the address, so the first layout measures what is shown.
    function selectTab(tab, keepsSubessay) {
        const { groupId } = tab;

        unmarkEssay(essays[amode.logic_phase][amode.aspect]);
        selectedTab(groupId).dom$.removeClass('chosen');

        amode[groupId] = tab.id;
        const essay = essays[amode.logic_phase][amode.aspect];
        const { subessays, subessaysById, defaultSubessay } = essay;
        amode.subessay = (
            (keepsSubessay && ns.haz(subessaysById, amode.subessay)) ||
            defaultSubessay ||
            subessays[0]
        ).id;

        markEssay(essay);
        markSelectedTab(tab);
        if (groupId === 'logic_phase') {
            updateAspectCaptions();
        }
    }

    //The style sheets show and hide things by the classes set here.
    function markEssay({ menu$, subessays }) {
        fapp.fappRoot$.addClass(
            `logic_phase--${amode.logic_phase} aspect--${amode.aspect}`);
        if (menu$) {
            menu$.addClass('chosen');
            subessays.forEach(({ menuItem$ }) => { menuItem$.addClass('chosen'); });
        } else {
            subessays[0].domEl$.addClass('chosen');
        }
    }

    function unmarkEssay({ menu$, subessays }) {
        fapp.fappRoot$.removeClass(
            `logic_phase--${amode.logic_phase} aspect--${amode.aspect}`);
        menu$?.removeClass('chosen');
        subessays.forEach(({ domEl$, menuItem$ }) => {
            domEl$.removeClass('chosen');
            menuItem$?.removeClass('chosen');
        });
    }

    //An essay's header may give its aspect a caption for its logic_phase only.
    function updateAspectCaptions() {
        ns.eachprop(essays[amode.logic_phase], ({ subessays }, aspect) => {
            const { tab, caption } = sconf.asp8theor_menus.aspect.duplicates[aspect];
            tab.caption$.html(subessays[0].header.menuCaption || caption);
        });
    }


    //Updates the page after the reader has chosen a tab or a subessay.
    function showChosenSubessay() {
        ssF.in_subessay_launch____amode2lemma(true);
        stdMod.sliders_value2pos?.();
        wrkwin.loadsDividerPosition();
        wrkwin.laysOutPage();

        // laysOutPage draws the diagram a moment later; drawing it now
        // keeps the old diagram from showing in the new tab
        stdMod.media_upcreate();
    }


    //Shows the text of the subessay and highlights its item in the menu.
    function markChosenSubessay({ essay, subessay }) {
        essay.subessays.forEach(({ domEl$, menuItem$ }) => {
            domEl$.removeClass('chosen');
            menuItem$?.removeClass('subexeg-toggler-chosen');
        });
        subessay.domEl$.addClass('chosen');
        subessay.menuItem$?.addClass('subexeg-toggler-chosen');
    }
})();
