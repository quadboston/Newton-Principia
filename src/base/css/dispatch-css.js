// The styles that depend on the site's settings or on the number of tabs.
(function () {
    const {
        ns, sconf, fconf, sDomN,
    } = window.b$l.apptree({
        sDomFExportList: { addDynamicCss },
    });
    return;


    // Runs once, after the essays are loaded, since they determine the tabs.
    function addDynamicCss() {
        const tabWidths = {
            logic_phase: tabWidth(sDomN.logic_phaseMenuMembersCount),
            aspect: tabWidth(sDomN.aspectionMenuMembersCount),
        };
        setCssVariables({
            '--main_horizontal_divider_width_px': sconf.main_horizontal_divider_width_px + 'px',
            '--doDisplayPageTopNavigatMenu': fconf.doDisplayPageTopNavigatMenu ? 'flex' : 'none',
            '--LEFT_SIDE_MENU_WIDTH': fconf.LEFT_SIDE_MENU_WIDTH + 'px',
            '--LEFT_SIDE_MENU_OFFSET_X': fconf.LEFT_SIDE_MENU_OFFSET_X + 'px',
            '--logic_phaseChildWidth': tabWidths.logic_phase,
            '--aspectionChildWidth': tabWidths.aspect,
            '--leftTopLeafLength':
                sDomN.aspectionMenuMembersCount * fconf.LEFT_SIDE_MENU_ITEM_LENGTH,
        });
        ns.globalCss.add(
            tabPlacesCss('logic_phase', sDomN.logic_phaseMenuMembersCount, tabWidths.logic_phase) +
            tabPlacesCss('aspect', sDomN.aspectionMenuMembersCount, tabWidths.aspect),
            'lemma-style');
    }

    function setCssVariables(variables) {
        Object.entries(variables).forEach(([name, value]) => {
            document.documentElement.style.setProperty(name, value);
        });
    }

    // in percent of the group's width
    function tabWidth(tabsCount) {
        return Math.round(100 / tabsCount);
    }

    // The places of a group's tabs, and of the highlight (.shuttle), which
    // slides to the selected tab. tabs.js sets the classes that end in a number.
    function tabPlacesCss(groupId, tabsCount, width) {
        return Array.from({ length: tabsCount }, (_, index) => `
            .menu-teaf.${groupId} .litem-${index},
            .menu-teaf.${groupId} .shuttle-${index} {
                left: ${width * index}%;
            }`
        ).join('');
    }
})();
