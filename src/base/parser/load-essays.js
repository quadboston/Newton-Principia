//Loads the page's content files and splits them into essays. An essay is the
//text one tab (logic_phase) shows in one version (aspect):
//      essays[logic_phase][aspect] = {
//          subessays,          the essay's parts, in order
//          subessaysById,      the same parts by id
//          defaultSubessay,    the part whose header has "default" : "1", if any
//      }
//Each part has an id, a header (its JSON settings) and a script (its text,
//with topic links and active fragments still in markup).
//contents/READMEs/README-HOW-TO-SCRIPT.txt describes the markup.
(function () {
    const {
        ns, sn, nsmethods, haz, eachprop,
        fconf, sconf, ssD, sDomN, capture, rg,
        topicColors_repo, topicColors_repo_camel2col, essays,
        stdMod, amode, userOptions
    } = window.b$l.apptree({
        ssFExportList: {
            loadsEssays,
        },
    });
    return;


    function loadsEssays(essaysAreReady_cb) {
        const files = fconf.sappId2lemmaDef[fconf.sappId]['contents-list']
            .filter(name => name.trim())
            .map(name => ({
                id: name,
                link: `${fconf.pathToContentSite}/contents/${fconf.sappId}/${name}`,
            }));
        nsmethods.loadAjaxFiles(files, loadedFiles => {
            parsesEssays(files.map(file => loadedFiles[file.id].text).join(''));
            setsBackgroundImage();
            setsTabMenus();
            essaysAreReady_cb();
        });
    }


    //==================================================
    // //\\ parsing
    //==================================================
    function parsesEssays(text) {
        text.split('*::*').forEach(parsesSubessay);
        addsMissingEssays();
        setsCapturedStates();
    }

    //subessayText is like:
    //     proof|english
    //     { "subessay" : "corollary1", ... }
    //     *..*
    //     script
    //where the header and its *..* are optional
    function parsesSubessay(subessayText) {
        const parts = subessayText.match(/^([^|]*)\|(\S*)\s*\n([\s\S]*)$/);
        if (!parts || !parts[3]) return;
        const [, logic_phase, aspect, headerAndScript] = parts;
        if (aspect === 'latin' && !userOptions.showingLatin()) return;

        const scriptMark = headerAndScript.indexOf('*..*');
        const hasHeader = scriptMark > -1;
        const headerText = hasHeader ? headerAndScript.substring(0, scriptMark).trim() : '';
        const header = headerText ? JSON.parse(headerText) : {};
        const script = hasHeader ? headerAndScript.substring(scriptMark + 4) : headerAndScript;

        const subessay = addsSubessay(logic_phase, aspect, header, script);
        if (header.default === '1') {
            essays[logic_phase][aspect].defaultSubessay = subessay;
        }
        if (logic_phase === fconf.logic_phaseId && !amode.logic_phase) {
            setsInitialMode(subessay);
        }
        eachprop(header['fixed-colors'] || {}, (color, topicName) => {
            topicColors_repo[nsmethods.toCssIdentifier(topicName)] = color;
            topicColors_repo_camel2col[topicName] = color;
        });
    }

    function addsSubessay(logic_phase, aspect, header, script) {
        const phaseEssays = sn(logic_phase, essays);
        const essay = sn(aspect, phaseEssays, { subessays: [], subessaysById: {} });
        const id = haz(header, 'subessay') || String(essay.subessays.length);
        const subessay = { id, header, script };
        essay.subessays.push(subessay);
        essay.subessaysById[id] = subessay;
        return subessay;
    }

    //Chooses the tab, the version and the subessay the page opens with.
    //Runs for the first subessay of the opening tab.
    function setsInitialMode(firstSubessay) {
        if (!fconf.aspectId) return;
        amode.logic_phase = fconf.logic_phaseId;
        amode.aspect = fconf.aspectId;
        amode.subessay = haz(fconf, 'subessayId') ||
                         ns.getSubessayIdFromURL() || firstSubessay.id;
    }

    //Gives every tab every version found in the content, with an empty
    //subessay where the content has none, so any two can be chosen together.
    function addsMissingEssays() {
        eachprop(essays, phaseEssays => {
            eachprop(phaseEssays, (essay, aspect) => {
                eachprop(essays, (otherPhaseEssays, otherPhase) => {
                    if (!haz(otherPhaseEssays, aspect)) {
                        addsSubessay(otherPhase, aspect, {}, '');
                    }
                });
            });
        });
    }

    //Makes the diagram states captured for each mode available to
    //in_subessay_launch____amode2lemma, which applies them.
    function setsCapturedStates() {
        const states = haz(capture, '__amode2rgstate');
        if (states) {
            ssD.__amode2rgstate = states;
            delete capture.__amode2rgstate;
        } else {
            sn('__amode2rgstate', ssD, []);
        }
    }
    //==================================================
    // \\// parsing
    //==================================================


    //The background image is the "mediaBgImage" of the first header that has
    //one (null or "" means no image), or else the one in sconf.
    function setsBackgroundImage() {
        const { imgRk } = stdMod;
        let image;
        if (userOptions.usingBackgroundImage()) {
            const headersWithImage = [];
            eachSubessay(({ header }) => {
                if ('mediaBgImage' in header) headersWithImage.push(header);
            });
            image = (headersWithImage[0] || sconf).mediaBgImage;
            fconf.timeToShowOriginalDiagram_effective =
                image ? fconf.timeToShowOriginalDiagram : 1;
        } else {
            rg.detected_user_interaction_effect_DONE = true;
        }
        imgRk.cssId = 'bg0';
        imgRk.hasImage = !!image;
        imgRk.srcParsed = image ?
            `${fconf.pathToContentSite}/contents/${fconf.sappId}/img/${image}` :
            fconf.engineImg + '/empty.png';
    }


    //Lists the choices of the two menus, tabs (logic_phase) and versions
    //(aspect), as { id, caption } in the order they appear in the content.
    //"duplicates" holds the same choices by id.
    //Captions come from the headers of the essays' first subessays.
    function setsTabMenus() {
        const menus = sconf.asp8theor_menus = {
            logic_phase: { list: [], duplicates: {} },
            aspect: { list: [], duplicates: {} },
        };
        eachprop(essays, (phaseEssays, logic_phase) => {
            eachprop(phaseEssays, (essay, aspect) => {
                const { header } = essay.subessays[0];
                const tab = menuChoice(menus.logic_phase, logic_phase);
                if (header.logic_phaseCaption) {
                    tab.caption = header.logic_phaseCaption;
                }
                const version = menuChoice(menus.aspect, aspect);
                if (header.menuCaption) {
                    version.caption = header.menuCaption;
                    version.studylab = header.studylab;
                }
            });
        });
        sDomN.logic_phaseMenuMembersCount = menus.logic_phase.list.length;
        sDomN.aspectionMenuMembersCount = menus.aspect.list.length;

        //the diagram's points can be dragged in every version
        fconf.dragPointDecoratorClasses =
            menus.aspect.list.map(version => 'aspect--' + version.id);
    }

    //returns the menu's choice with this id, adding it if it's new
    function menuChoice(menu, id) {
        if (!menu.duplicates[id]) {
            menu.duplicates[id] = { id };
            menu.list.push(menu.duplicates[id]);
        }
        return menu.duplicates[id];
    }

    function eachSubessay(callback) {
        eachprop(essays, phaseEssays => {
            eachprop(phaseEssays, essay => essay.subessays.forEach(callback));
        });
    }
})();
