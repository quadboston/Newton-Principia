//\\// Application Entry
(function () {
const {
        ns, sn, $$, eachprop, nsmethods, html,
        fapp, fconf, sconf, engCssMs, sDomF, sDomN,
        srg_modules,
        stdMod, ssF, wrkwin,
} = window.b$l.apptree({});

    //======================================================
    // //\\ establishes landing-start-state
    //======================================================
    document.documentElement.className += 'non-loaded';
    $$.create('style')
        .to(document.head)
        .html(
            "html.non-loaded body { \n" +
                "opacity :0; \n" +
            "} \n" +
            "html body { \n" +
            "    opacity :1; \n" +
            "} \n"
        );
    //======================================================
    // \\// establishes landing-start-state
    //======================================================
    //main application entry
    document.addEventListener("DOMContentLoaded", LANDING_I___app_main);
    return;


    //***********************************************
    // //\\ begins establish home and lemmas
    //***********************************************
    function LANDING_I___app_main() {
        //=========================
        // //\\ home8lemmas
        // //\\ sets ids and titles
        //===============================
        // if fconf.sappId is undefined, sets it to 'home-pane' (otherwise it's the page id, ex b1sec1lemma6)
        sn('sappId', fconf, 'home-pane');
        fconf.sappId2lemmaDef = Object.fromEntries(
            fconf.ix2lemmaDef.map(page => [page.sappId, page]));
        fapp.setUIConstants();
        fapp.setColors();
        fapp.lemmaDef = fconf.sappId2lemmaDef[fconf.sappId];
        html.describePage();
        fconf.sappIdUnCamel = nsmethods.toCssIdentifier(fconf.sappId);
        //=========================
        // \\// sets ids and titles
        //===============================

        //===============================
        // //\\ preconstructs home8lemmas
        // adds bsl-approot, bsl-home-pane, page-top-nav-bar to DOM
        //===============================
        html.createPageFrame();
        html.builds_homePane();
        //===============================
        // \\// preconstructs home8lemmas
        // \\// home8lemmas
        //=========================

        if (fconf.sappId === 'home-pane') {
            //// home. apparently does not do any modules landing-load
            LANDING_VII___landingFlag_8_nextLemmaButtons();
            sDomN.toggleFrontPage(!!'goToFrontPage');
            ns.scrollsToHash();
        } else {
            sDomN.toggleFrontPage(!'goToFrontPage');
            LANDING_III___config8run_lemmaModules(); //no home-pane modules
        }
    }
    //***********************************************
    // \\// begins establish home and lemmas
    //***********************************************

    //***********************************************
    // //\\ establishes lemmas (loads page specific scrips)
    //***********************************************
    function LANDING_III___config8run_lemmaModules() {
        fconf.lemmaCode_fullpath = fconf.pathToContents + "/" +
                                   fapp.lemmaDef.sappId;
        //-------------------------------------------------
        // //\\ prepares sub-application-source-code-files,
        //      sub-application === lemma
        //-------------------------------------------------
        nsmethods.loadScripts(
            [
                { src: fconf.lemmaCode_fullpath + "/lemma-conf.js" }
            ],
            landing_III_cb,
        );
        //-------------------------------------------------
        // \\// prepares sub-application-source-code-files,
        //-------------------------------------------------
        return;

        function landing_III_cb() {
            //"ancestor" scripts list now is "inside" of function fapp.lemmaConfig
            //deep copy, original does not change
            ns.paste(fapp.lemmaDef, fapp.lemmaConfig());
            //establishes array if missed
            sn('codesList', fapp.lemmaDef, []);
            fconf.ancestor_ref = ns.haz(fapp.lemmaDef, 'sappCodeReference');
            fconf.ancestorCode_fullpath = fconf.pathToContents + "/" +
                                          fconf.ancestor_ref;
            // //\\ loads jscodes and continues
            if (fconf.ancestor_ref) {
                ////preloads referenced jscodes before own jscodes
                nsmethods.loadScripts(
                    [
                        { src: fconf.ancestorCode_fullpath + "/lemma-conf.js"
                        }
                    ],
                    function () {
                        ////uses own placeholder of-jscodes-list or adds missed
                        fapp.jsCodesList = sn('codesList', fapp.lemmaConfig(), []);
                        //loads own jscodes and continues landing
                        LANDING_IV___loadLemmaJSCodes();
                    }
                );
            } else {
                fapp.jsCodesList = [];
                ////loads own jscodes and continues landing
                LANDING_IV___loadLemmaJSCodes();
            }
            // \\// loads jscodes and continues
        }

        //loads JS-scripts for specific lemma
        function LANDING_IV___loadLemmaJSCodes() {
            loadsJSScripts();

            function loadsJSScripts() {
                ///we complete paths for ancestor list if any
                fapp.jsCodesList.forEach(function (codeItem) {
                    codeItem.src = fconf.ancestorCode_fullpath + "/js/" + codeItem.src;
                });

                ///adds ancestors (if any) to descendants(if any) and accumulates
                ///result in fapp.jsCodesList
                fapp.lemmaDef.codesList.forEach(function (codeItem) {
                    fapp.jsCodesList.push({
                        src: fconf.lemmaCode_fullpath + "/js/" + codeItem.src
                        });
                });
                //fapp.jsCodesList has ancestor and desc list merged and
                //polished for fapp.lemmaDef.sappId
                //goes again to web site and gets all js-codes for lemma:
                nsmethods.loadScripts(fapp.jsCodesList, loadsJSScripts_atLastLoadedScript);

                function loadsJSScripts_atLastLoadedScript() {
                    //----------------------------------------------------------
                    ///module can be executed right after load if it is safe or
                    ///module can register subs. in setModule and execute them
                    ///here right below after all lemma-modules are loaded,
                    ///
                    ///executes loaded modules from modules registry
                    ///this is a second and a last round of executing setModule for
                    ///lemma modules
                    eachprop(srg_modules, function (setModule, wwProp) {
                        setModule();
                    });
                    //----------------------------------------------------------

                    //==========================================================
                    // //\\ init_conf for models
                    //==========================================================
                    //adds common-module data to fconf.sconf
                    ssF.init_conf();
                    {
                        //expansion patch: todm: make function for this:
                        //unscaled mediaSize = originalMod2inn_scale * modelSize,
                        sconf.originalMod2inn_scale = sconf.mod2inn_scale;
                        ssF.expandConfig();
                        ns.readsConfigFromUrl(sconf);
                    }
                    ns.readsConfigFromUrl(fconf); //overriding url-query one more time
                    //URLs without tabs, such as links between essays,
                    //open the tab the site's own links open
                    sn('logic_phaseId', fconf, 'claim');
                    sn('aspectId', fconf, ns.DEFAULT_ASPECT_ID);
                    //==========================================================
                    // \\// init_conf for models
                    //==========================================================


                    sDomF.createPanes();
                    sDomF.createHelpBox();
                    sDomF.createLabButtons();
                    sDomF.createDiagramElements();

                    ///loads Book
                    ssF.loadsEssays(
                        function () {
                            ////essays are ready now,

                            ////executes loaded "proferssor's scripts"
                            //=======================================
                            // //\\ html and css
                            //=======================================
                            //set up css that requires js vars
                            engCssMs.dispatches_css();

                            //...........................................................

                            //=======================================
                            // \\// html and css
                            //=======================================

                            ////perhaps this is a cause of random failed load bug: ...
                            ////the body which follows below can be put in
                            ////cb for image-loader-ajax
                            sDomF.loadBookPicture(
                                ///this callback goes to final event of
                                ///loading all media-bg-images:
                                () => {
                                    LANDING_VI___buildsEssays8majorInit();
                                    LANDING_VII___landingFlag_8_nextLemmaButtons();
                                    ns.scrollsToHash();
                                }
                            );
                        }
                    );
                }
            }
        }
    }

    //does: builds the essays, then sets up the app, its menu and its events
    function LANDING_VI___buildsEssays8majorInit() {
        ssF.buildsEssays();

        // init legends here to ensure they are in DOM when layout it calculated
        // todo: some pages use stdMod, others ssF - should be same
        stdMod.createsLegend?.();
        ssF.createsLegend?.();

        //======================================================
        // //\\ stdModPatch
        //======================================================
        // todm: patch: generates pars needed possibly for
        //       d8d creation and decorational points
        //       before first resize set these pars
        //       appar. needed for:
        //              coordinates.js::mediaUnitsPerCssPixel() and
        //              coordinates.js::mediaToCss()
        stdMod.bgImgOffset = 0;
        stdMod.bgImgW = 1000;
        //======================================================

        //================================================================
        // **api simSceSvg_narrowestAsp
        //Asp when scene svg is shrinked to minimal possible value,
        //when svg-width fits bg image width:
        stdMod.simSceSvg_narrowestAsp =
            sconf.innerMediaHeight/sconf.innerMediaWidth;
        //======================================================
        // \\// stdModPatch
        //======================================================
        ssF.startDiagram();

        sDomF.createTabs();
        stdMod.finishStart?.(); // for a page with more to set up
        nsmethods.establishesContentTriggers();

        window.addEventListener('resize', () => wrkwin.laysOutPage());
        wrkwin.laysOutPage(); // initial element sizing for page layout

        sDomF.setupCapturedLinks();
    }

    ///apparently does not do any modules landing-load
    function LANDING_VII___landingFlag_8_nextLemmaButtons() {
        //--------------------------------------------
        // //\\ remove_landing_state_from_top_html();
        //--------------------------------------------
        //.todmm ... why without 1s transition the
        //.landing flickers?
        //.todm ... use regEx to cooperate with
        //.other frameworks on html-element
        var de = document.documentElement;
        de.className = de.className.replace('non-loaded', '');
        //--------------------------------------------
        // \\// remove_landing_state_from_top_html();
        //--------------------------------------------
        sDomF.setupPageArrows();

        //todo: do observe does it fix vertical-misplacement-bug?
        //      remove this fix, reproduce
        //      vertical-misplacement-bug and solve it thoroughtly:
        document.body.scrollTop = 0; //todo ... type number? not a "0px"
    }
})();
