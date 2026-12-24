(function () {
    const {
        ns, sn, nsmethods, has, haz, eachprop,
        fconf, sconf, ssD, sapp, sDomN, capture, rg,
        topicColors_repo, topicColors_repo_camel2col, essays,
        stdMod, amode, userOptions
    } = window.b$l.apptree({
        ssFExportList: {
            loadsEssays,
        },
    });
    return;


    ///==========================================
    /// creates html for text pane
    /// loads_scenarioList8refs8conf8contents__8__builds_exegs8subexegs
    ///==========================================
    function loadsEssays(
        essaysAreReady_cb
    ) {
        let allText = "";
        const lemmaConfig = fconf.sappId2lemmaDef[fconf.sappId];
        loadsContentFiles(lemmaConfig);
        return;

        ///This ajax-load takes contents-files, concatenates them, and calls
        ///final subroutine, parsesEssays.
        function loadsContentFiles(lemmaConfig) {
            const lemma_bookfiles_list = lemmaConfig['contents-list'];
            //=========================================================
            // //\\ ajax load
            //=========================================================
                // //\\  making the list
                //------------------------------------
                const lbf_forAjax = [];

                lemma_bookfiles_list.forEach(function (listItem) {
                    if (!listItem.match(/^\s*$/)) {
                        lbf_forAjax.push({
                              id: listItem,
                              link: fconf.pathToContentSite + '/contents/' +
                                     fconf.sappId + '/' + listItem
                        });
                    }
                });
                //------------------------------------
                // \\//  making the list
                //------------------------------------

                //------------------------------------
                // //\\  making the load
                //------------------------------------
                nsmethods.loadAjaxFiles(lbf_forAjax, function (loadedFilesById_II) {
                        lbf_forAjax.forEach(function (listItem) {
                            allText += loadedFilesById_II[listItem.id].text;
                        });
                        parsesEssays(lemmaConfig);
                    }
                );
                //------------------------------------
                // \\//  making the load
            //=========================================================
            // \\// ajax load
            //=========================================================
        }


        //====================================================
        // //\\ on content Files Load Success
        //====================================================
        function parsesEssays(lemmaConfig) {
            const SUBESSAYS_DIVIDOR = /\*::\*/g;
            const subessayScripts = allText.split(SUBESSAYS_DIVIDOR);

            //=========================================================
            // //\\ splits text to subessayScripts
            //      and prebuilds esssay-placeholders and indexes them
            //=========================================================
            subessayScripts.forEach(function (subessayScript) {
                //removes subessayScripts which are empty text
                if (subessayScript.replace(/(\s|\n\r)*/g, '').length === 0) return;

                //--------------------------------------
                // //\\ splits the subessayScript ...
                //--------------------------------------
                //      subessayScript = proof|english precontent
                //             precontent = \nJSON*..*\n content
                //             JSON in subessayScript is optional
                //
                //      below: parts[1] = logic_phase_id: claim, proof,
                //                                            theorems, neutral, ...
                //             parts[2] = aspect_id: english,... latin, ...
                //             parts[3] = precontent
                //https://stackoverflow.com/questions/2429146/
                //      javascript-regular-expression-single-space-character
                const parts =
                        subessayScript.match(/^([^\|]*)\|([^\s]*)\s*\n([\s\S]*)$/);

                //parts[3] is text itself
                if (parts && parts[3]) {
                    const logic_phase_id = parts[1];
                    const aspect_id   = parts[2];
                    const precontent  = parts[3];

                    if (!aspectTurnedOn(aspect_id)) {
                        return;
                    }
                    const wIx         = precontent.indexOf("*..*");
                    let headerText, script;
                    if (wIx > -1) {
                        headerText = precontent.substring(0, wIx-1);
                        script = precontent.substring(wIx+4);
                    } else {
                        script  = parts[3];
                    }

                    //converts essayion's-header-script to header-js-object,
                    //will be attached to essay-section only at the very end of this loop,
                    //assumes if headerText exists, it must be valid JSON,
                    const header = headerText ? JSON.parse(headerText) : {};

                    //===============================================================
                    // //\\ sets initial amode
                    //===============================================================
                    sn(logic_phase_id, essays);
                    const essay     = sn(aspect_id, essays[logic_phase_id]);

                    //group of "objectivied"-subessayScripts === group of subessays,
                    //subessay is to be further structured,
                    const subessays    = sn('subessays', essay, []);

                    const index  = subessays.length;

                    //..................................................
                    //normalizes subessay id:
                    sn('subessay', header, index + '');
                    //..................................................

                    //----------------------------------------------------------------
                    // //\\ sets sapp.amodel_initial
                    //      to "default" or to the first essay if no "default"
                    //----------------------------------------------------------------
                    if (logic_phase_id === fconf.logic_phaseId) {
                        let ami = haz(sapp, 'amodel_initial');
                        if (!ami) {
                            ami = sn('amodel_initial', sapp, {});
                            const logic_phaseId  = haz(fconf, 'logic_phaseId');
                            const aspectId    = haz(fconf, 'aspectId');
                            if (logic_phaseId && aspectId) {
                                let subessayId  = haz(fconf, 'subessayId');
                                if (!subessayId) {
                                    subessayId = ns.getSubessayIdFromURL(); // returns 0 if none
                                    if (!subessayId) {
                                        subessayId = header.subessay;
                                    }
                                }
                                ami.logic_phase = logic_phaseId;
                                ami.aspect = aspectId;
                                ami.subessay = subessayId;
                            }
                        }
                        //**********************************
                        //at least from now, amode is set
                        //**********************************
                        Object.assign(amode, ami);
                    }
                    //----------------------------------------------------------------
                    // \\// sets sapp.amodel_initial
                    //===============================================================
                    // \\// sets initial amode
                    //===============================================================


                    //---------------------------------------------------------------
                    // //\\ adds topic-categories from
                    //---------------------------------------------------------------
                    //      header, 'fixed-colors' to topicColors_repo
                    //      for entire lemma
                    const wwfc = haz(header, 'fixed-colors');
                    if (wwfc) {
                        Object.keys(wwfc).forEach(topicKey => {
                            const tk = nsmethods.toCssIdentifier(topicKey);
                            topicColors_repo[tk] = wwfc[topicKey];
                            topicColors_repo_camel2col[topicKey] = topicColors_repo[tk];
                        });
                    }
                    //---------------------------------------------------------------
                    // \\// adds topic-categories from
                    //---------------------------------------------------------------

                    //---------------------------------------------------------
                    // //\\ digesting app-mode to lemma conditions
                    //---------------------------------------------------------
                    const wwCond = haz(capture, "__amode2rgstate");
                    if (wwCond) {
                        ssD.__amode2rgstate = wwCond;
                        delete capture.__amode2rgstate;
                    } else {
                        sn('__amode2rgstate', ssD, []);
                    }
                    //---------------------------------------------------------
                    // \\// digesting app-mode to lemma conditions
                    //---------------------------------------------------------

                    //---------------------------------------------------------
                    // //\\ does index script and header
                    //---------------------------------------------------------
                    const subessay = {
                        script,
                        header,
                    };
                    const subessaysById = sn('subessaysById', essay);

                    subessaysById[header.subessay] = subessay;

                    subessays.push(subessay);
                    //---------------------------------------------------------
                    // \\// does index script and header
                    //---------------------------------------------------------
                }
                //--------------------------------------
                // \\// splits the subessayScript ...
                //--------------------------------------
            });

            //---------------------------------------------
            // //\\ adds dummy aspects (placeholders)
            //---------------------------------------------
            ///     letting other therorions to script
            ///     this aspect_id in book's text
            eachprop(essays, (phaseEssays, phaseId) => {
                eachprop(phaseEssays, (aspect, aspect_id) => {
                    eachprop(essays, (phaseToFill, phaseToFillId) => {
                        if (has(phaseToFill, aspect_id)) return;
                        const essay = phaseToFill[aspect_id] = {};
                        const index  = 0;
                        const header = { subessay: index + '' };
                        const subessay = {
                            script: '',
                            header,
                        };
                        const subessaysById = sn('subessaysById', essay);
                        subessaysById[header.subessay] = subessay;
                        essay.subessays = [subessay];
                    });
                });
            });
            //---------------------------------------------
            // \\// adds dummy aspects (placeholders)
            // \\// splits text to subessayScripts
            //=========================================================


            //===========================================================
            /// collect BgImg, set Menu, dec Point_parentClasses
            ///     continues to spawn essays after all essays placeholders
            ///     have been established from parser
            //===========================================================
            sconf.asp8theor_menus = {};

            eachprop(essays, (phaseEssays, logic_phase_id) => {
                eachprop(phaseEssays, (essay, aspect_id) => {
                    essay.subessays.forEach((subessay, subexId) => {
                        const header = subessay.header;
                        setsBackgroundImage(header, subessay);

                        ///we need menu and classes only once per theor-aspect pair
                        if (subexId === 0) {
                            //.not elegant: should be in "logic_phase" loop, not in child loop,
                            addsToTabMenu(logic_phase_id, 'logic_phase', header);

                            addsToTabMenu(aspect_id, 'aspect', header);
                            //******************************************************************
                            // //\\ collects decPoint_parentClasses for d8dp.createFramework
                            //      media-drag-decoration-enabled-aspect
                            //      todm: looks like useless artifact.
                            //******************************************************************
                            //      currently unlocks all aspects in content for
                            //                        ===========
                            //      being able to have dragged points and other
                            //      elements in model,
                            //
                            //      apparent side effect is increasing a specifity for
                            //      some CSS in "decorator.css.js"
                            //
                            //used in: d8dp.createFramework({
                            //         decPoint_parentClasses : fconf.dragPointDecoratorClasses,
                            const wDecArr = sn('dragPointDecoratorClasses', fconf, []);

                            const wDecorAspect = 'aspect--' + aspect_id;
                            if (wDecArr.indexOf(wDecorAspect) < 0) {
                                wDecArr.push(wDecorAspect);
                            }
                            //******************************************************************
                            // \\// collects decPoint_parentClasses for d8dp.createFramework
                            //******************************************************************
                        }

                        ///scans all subessayScripts ( not only subessay-0 ),
                        ///finds default, and places this
                        ///subessay into subessay's-parent default
                        ///
                        ///for some reason, essay-section memorizes parent-header if
                        ///parent is an effective default
                        ///remembers default for easy access
                        if (haz(header, "default") === '1') {
                            //todm ... name "default" is very unlucky, do change it ...
                            essay["default"] = subessay;
                        }
                    });
                });
            });


            essaysAreReady_cb();
            //todo do resolve this construct in CSS ... it may be make
            //extra specifity and removing this set will change this specifity and
            //damage the application
            return;


            //=======================================
            // //\\ parses and sets menu
            //=======================================
            function addsToTabMenu(itemId, menuName, header) {
                //=======================================
                // //\\ how submenu built
                //=======================================
                    /*
                    asp8theor_menus :
                    {
                        logic_phase: {
                            list:
                            [
                                { id:'claim' },
                                { id:'proof' }
                            ]
                        },
                        aspect: {
                            list:
                            [
                                { id:'latin',   caption:'Latin' },
                            ....
                        }
                        //worked
                        ,decorations: {
                            list:
                        ....
                    }
                    */
                //=======================================
                // \\// how submenu built
                //=======================================
                const men = sconf.asp8theor_menus[menuName] = sconf.asp8theor_menus[menuName] ||
                     {  list: [],
                        duplicates: {}  //todm: this repeats parts of "essays" ... proliferation
                     };
                if (!men.duplicates[itemId]) {
                    const menuItem = { id: itemId };
                    men.duplicates[itemId] = menuItem;
                    men.list.push(menuItem);
                    if (menuName === 'logic_phase') {
                        sDomN.logic_phaseMenuMembersCount =
                            (sDomN.logic_phaseMenuMembersCount || 0) + 1;
                    } else if (menuName === 'aspect') {
                        sDomN.aspectionMenuMembersCount =
                            (sDomN.aspectionMenuMembersCount || 0) + 1;
                    }
                }


                ///at least one caption should exist among twin aspects
                if (haz(header, 'menuCaption') && menuName === 'aspect') {
                    men.duplicates[itemId].caption = header.menuCaption;
                    men.duplicates[itemId].studylab = header.studylab;
                }
                if (header.logic_phaseCaption && menuName === 'logic_phase') {
                    men.duplicates[itemId].caption = header.logic_phaseCaption;
                }
            }
            //=======================================
            // \\// parses and sets menu
            //=======================================


            // //\\ bg images
            /// collects all possible background images racks

            //******************************************************
            //puts bg image into subessay for consumption in sim scene,
            //imgId is === "empty" or "path-to-image-in-img-folder":
            //      see this below: stdMod.imgRk.srcParsed = src,
            //******************************************************
            function setsBackgroundImage(header, subessay) {
                stdMod.imgRk.cssId = 'bg0';
                //*************************************************************
                //first new-s ubmodel header must have img if s ubmodel needs it,
                //      bg image is per s ubmodel
                //*************************************************************
                if (!userOptions.usingBackgroundImage()) {
                    rg.detected_user_interaction_effect_DONE = true;
                    stdMod.imgRk.srcParsed = fconf.engineImg + '/empty.png';
                    stdMod.imgRk.hasImage = false;
                    return;
                }
                if (haz(stdMod.imgRk, 'imgFoundInText')) return;

                // //\\ establishes image source file name
                const headerHasImage = has(header, 'mediaBgImage');
                const imgInSconf = haz(sconf, 'mediaBgImage');
                let imgId;
                if (headerHasImage) {
                    const imgInHeader = header.mediaBgImage;
                    imgId = imgInHeader === null || imgInHeader === '' ?
                                '*empty*' : ''+imgInHeader;
                    stdMod.imgRk.imgFoundInText = true;
                } else if (imgInSconf)  {
                    imgId = imgInSconf;
                } else {
                    imgId = '*empty*';
                }
                stdMod.imgRk.srcParsed = imgId === '*empty*' ?
                     fconf.engineImg + '/empty.png' :
                        fconf.pathToContentSite + '/contents/' +
                        fconf.sappId + '/img/' + imgId;
                stdMod.imgRk.hasImage = imgId !== '*empty*';
                // a later section's image replaces an earlier empty one,
                // so the timeout must follow the image finally chosen
                fconf.timeToShowOriginalDiagram_effective =
                    imgId === '*empty*' ? 1 : fconf.timeToShowOriginalDiagram;
                // \\// establishes image source file name
            }
            // \\// bg images
        }
        //====================================================
        // \\// on content Files Load Success
        //====================================================


        function aspectTurnedOn(aspect_id) {
            if (aspect_id === 'latin') {
                return userOptions.showingLatin();
            }
            return true;
        }
    }
})();
