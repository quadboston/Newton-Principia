//Turns the essays that load-essays.js made into the page's text: splits them
//into fragments, creates their elements and menus, and sets up topic links.
(function () {
    const {
        $$, cssp, globalCss, eachprop, haz,
        sDomN, sDomF, ssD, ssF, essays,
        amode, userOptions
    } = window.b$l.apptree({
        ssFExportList: {
            buildsEssays,
        },
    });
    return;


    //Runs once, after the diagram's background image has loaded.
    function buildsEssays() {
        ssF.createsFixedColorTopics();
        eachEssay(essay => essay.subessays.forEach(subessay => {
            subessay.fragments = splitsIntoFragments(subessay.script);
            subessay.fragments.forEach(fragment => {
                eachprop(fragment, text => ssF.collectsTopicLinks(text));
            });
        }));
        addsVisibilityCss();
        eachEssay(createsEssayDom);

        //these need every topic and link in the text to be known
        ssF.setsTopicStyles();
        eachEssay(essay => essay.subessays.forEach(addsTextToSubessay));
        ssF.highlightsTopicsOnHover();
        ssF.addsTopicCss();
        ssF.addsTopicHighlightCss();
        ssF.addsTopicLinkCss();
    }

    function eachEssay(callback) {
        eachprop(essays, (phaseEssays, logic_phase) => {
            eachprop(phaseEssays, (essay, aspect) => {
                callback(essay, logic_phase, aspect);
            });
        });
    }


    //Splits a script at its ¿ marks into fragments like { state : text }.
    //Plain text has the state "static" and always shows. An active fragment,
    //¿?{ "left" : "...", "right" : "..." }¿, has several states; each one's
    //text shows while its class, such as "active-left", is on the text pane.
    function splitsIntoFragments(script) {
        return script.split('¿').map(part =>
            part.startsWith('?') ? JSON.parse(part.substring(1)) : { static: part });
    }


    //Shows the diagram elements that belong to the chosen tab, version or
    //subessay, such as an element with the class "logic_phase--proof".
    //Elements with the class "hidee" are hidden the rest of the time.
    function addsVisibilityCss() {
        const selectors = new Set();
        const addsSelector = mode =>
            selectors.add(`svg.bsl--svgscene.${mode} .${mode}`);
        eachEssay((essay, logic_phase, aspect) => {
            addsSelector('logic_phase--' + logic_phase);
            addsSelector('aspect--' + aspect);
            essay.subessays.forEach(({ id }) => addsSelector('subessay--' + id));
        });
        globalCss.add(`
            .bsl--svgscene .hidee {
                display : none;
            }
            ${[...selectors].join(',\n')} {
                display : block;
            }`);
    }


    //Creates an essay's elements: its menu, if it has one, and then an empty
    //element for each subessay.
    function createsEssayDom(essay, logic_phase, aspect) {
        if (userOptions.shouldShowSubessayMenu(essay)) {
            createsSubessayMenu(essay);
        }
        essay.subessays.forEach(subessay => {
            subessay.domEl$ = $$.create('div')
                .addClass(`original-text ${logic_phase} ${aspect} subessay-${subessay.id}`)
                .to(sDomN.essayPane$);
        });
    }

    function createsSubessayMenu(essay) {
        essay.menu$ = $$.create('div')
            .addClass('subessay-menu-container highlight-text-disabled')
            .to(sDomN.essayPane$);
        essay.subessays.forEach((subessay, index) => {
            const { id, header } = subessay;
            const itemClass = 'subessay-menuitem-id-' + index;
            subessay.menuItem$ = $$.create('div')
                .html(haz(header, 'subessayCaption') || haz(header, 'menuCaption') || id)
                .addClass('subessay-toggler highlight-text-disabled ' + itemClass)
                .on('click', () => choosesSubessay(id))
                .to(essay.menu$);
            $$.create('span')
                .addClass(itemClass)
                .html('<br>')
                .to(essay.menu$);
        });
    }

    function choosesSubessay(id) {
        const url = window.location.href;
        const newUrl = url.includes('subessayId=') ?
            url.replace(/subessayId=[^,]*/, `subessayId=${id}`) :
            `${url},subessayId=${id}`;
        if (needsReload(url, id)) {
            window.location.href = newUrl;
        } else {
            //the URL goes first, since updatesSubessay reads the subessay from it
            window.history.replaceState({}, '', newUrl);
            amode.subessay = id;
            sDomF.showChosenSubessay(true);
        }
    }

    //The glossary and the conics page load a different diagram for each kind
    //of conic, so they reload when a subessay is about another kind.
    function needsReload(url, subessayId) {
        const hasDiagramPerConic = url.includes('glossary') || url.includes('conics');
        return hasDiagramPerConic && conicOf(url) !== conicOf(subessayId);
    }

    function conicOf(text) {
        return ['hyperbola', 'parabola'].find(conic => text.includes(conic)) || 'ellipse';
    }


    function addsTextToSubessay(subessay) {
        subessay.fragments.forEach(fragment => {
            eachprop(fragment, (text, state) => {
                const stateClass = 'active-' + state;
                const fragment$ = $$.create('div')
                    .addClass(stateClass + ' exeg-frag')
                    .html(ssF.convertsTopicLinksToHtml(text))
                    .to(subessay.domEl$);
                insertsBookReferences(fragment$());
                globalCss.addOnce(`
                    .${cssp}-text-widget.${stateClass} .${stateClass} {
                        display : inline;
                    }`,
                    stateClass + '-style',
                );
            });
        });
    }

    //Fills each element that has a "book-reference-id" attribute with the
    //reference it names. The element's own text, such as "page 486", goes after
    //the title.
    function insertsBookReferences(domEl) {
        domEl.querySelectorAll('[book-reference-id]').forEach(element => {
            const id = element.getAttribute('book-reference-id');
            const reference = haz(ssD.bookReferences, id);
            if (!reference) return;
            const page = element.innerHTML.trim();
            element.innerHTML = reference;
            if (page) {
                element.querySelector('.trigger-option').insertAdjacentHTML(
                    'beforeend', `, <span class="reference-page">${page}</span>`);
            }
            const style = haz(ssD.bookReferences, id + '---inline-style');
            if (style) {
                element.style.cssText = style;
            }
        });
    }
})();
