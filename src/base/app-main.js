// Starts the app: builds the front page, and on a lemma's or proposition's
// page loads its files and builds its text and diagram.
(function () {
    const {
        ns, sn, $$, nsmethods, html,
        fapp, fconf, sconf, engCssMs, sDomF, sDomN,
        stdMod, ssF, wrkwin,
    } = window.b$l.apptree({});
    const root = document.documentElement;

    // hides the page until it is complete
    root.classList.add('non-loaded');
    $$.create('style')
        .to(document.head)
        .html('html.non-loaded body { opacity: 0; }');

    document.addEventListener('DOMContentLoaded', startApp);
    return;


    function startApp() {
        // the address has the page's id, except for the front page's
        sn('sappId', fconf, 'home-pane');
        fconf.sappId2lemmaDef = Object.fromEntries(
            fconf.ix2lemmaDef.map(page => [page.sappId, page]));
        fapp.setUIConstants();
        fapp.setColors();

        html.describePage();
        html.createPageFrame();
        html.builds_homePane();
        if (fconf.sappId === 'home-pane') {
            startFrontPage();
        } else {
            startLemma();
        }
    }

    function startFrontPage() {
        showPage();
        sDomN.toggleFrontPage(true);
        ns.scrollsToHash();
    }

    async function startLemma() {
        sDomN.toggleFrontPage(false);
        await loadLemmaScripts();
        configure();

        sDomF.createPanes();
        sDomF.createHelpBox();
        sDomF.createLabButtons();
        sDomF.createDiagramElements();
        await new Promise(resolve => ssF.loadsEssays(resolve));
        engCssMs.dispatches_css();
        await new Promise(resolve => sDomF.loadBookPicture(resolve));

        buildLemma();
        showPage();
        ns.scrollsToHash();
    }

    function showPage() {
        root.classList.remove('non-loaded');
        sDomF.setupPageArrows();
        document.body.scrollTop = 0;
    }


    //==============================================
    // //\\ loading and settings
    //==============================================
    // Loads the page's own scripts, which its lemma-conf.js lists. A page with
    // sappCodeReference uses the scripts of that other page, too. They run
    // first, so that the page's own can replace some of their functions.
    async function loadLemmaScripts() {
        const { sappId } = fconf;
        const conf = await loadLemmaConf(sappId);
        fconf.sappId2lemmaDef[sappId]['contents-list'] = conf['contents-list'];

        const scripts = scriptsOf(sappId, conf);
        const otherId = conf.sappCodeReference;
        if (otherId) {
            scripts.unshift(...scriptsOf(otherId, await loadLemmaConf(otherId)));
        }
        await loadScripts(scripts);
    }

    // lemma-conf.js sets fapp.lemmaConfig, a function
    async function loadLemmaConf(sappId) {
        await loadScripts([{ src: `${fconf.pathToContents}/${sappId}/lemma-conf.js` }]);
        return fapp.lemmaConfig();
    }

    function scriptsOf(sappId, { codesList = [] }) {
        return codesList.map(({ src }) => (
            { src: `${fconf.pathToContents}/${sappId}/js/${src}` }
        ));
    }

    function loadScripts(scripts) {
        return new Promise(resolve => nsmethods.loadScripts(scripts, resolve));
    }

    // Settings in the address replace those of the page.
    function configure() {
        ssF.init_conf();
        ssF.expandConfig();
        ns.readsConfigFromUrl(sconf);
        ns.readsConfigFromUrl(fconf);
        // an address without a tab opens the one that the site's links open
        sn('logic_phaseId', fconf, 'claim');
        sn('aspectId', fconf, ns.DEFAULT_ASPECT_ID);
    }
    //==============================================
    // \\// loading and settings
    //==============================================


    // builds the text and the diagram, and connects them to the reader's clicks
    function buildLemma() {
        ssF.buildsEssays();
        // the layout needs the size of the legend
        stdMod.createsLegend?.();
        ssF.startDiagram();
        sDomF.createTabs();
        stdMod.finishStart?.(); // for a page with more to set up
        nsmethods.establishesContentTriggers();

        window.addEventListener('resize', () => wrkwin.laysOutPage());
        wrkwin.laysOutPage();
        sDomF.setupCapturedLinks();
    }
})();
