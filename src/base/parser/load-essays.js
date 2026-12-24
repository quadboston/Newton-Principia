(function () {
    const {
        ns, sn, nsmethods, has, haz, eachprop,
        fconf, sconf, ssD, sapp, sDomN, capture, rg,
        topicColors_repo, topicColors_repo_camel2col, exegs,
        stdMod, amode, userOptions
    } = window.b$l.apptree({
        ssFExportList: {
            LANDING_V___loads_professorList8cont_8_buildsSubexegs,
        },
    });
    return;


    ///==========================================
    /// creates html for text pane
    /// loads_scenarioList8refs8conf8contents__8__builds_exegs8subexegs
    ///==========================================
    function LANDING_V___loads_professorList8cont_8_buildsSubexegs(
        prepare8do_LANDING_VI_and_beyond___cb
    ) {
        let allEssays__str = "";
        const lemmaConfig = fconf.sappId2lemmaDef[fconf.sappId];
        contentsList_2_essaions_2_exegs(lemmaConfig);
        return;

        ///This ajax-load takes contents-files, concatenates them, and calls
        ///final subroutine, subessays2subexegs_8_doProcessSubexegs.
        function contentsList_2_essaions_2_exegs(lemmaConfig) {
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
                            allEssays__str += loadedFilesById_II[listItem.id].text;
                        });
                        subessays2subexegs_8_doProcessSubexegs(lemmaConfig);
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
        function subessays2subexegs_8_doProcessSubexegs(lemmaConfig) {
            const SUBESSAYS_DIVIDOR = /\*::\*/g;
            const subessays = allEssays__str.split(SUBESSAYS_DIVIDOR);

            //=========================================================
            // //\\ splits text to subessays
            //      and prebuilds esssay-placeholders and indexes them
            //=========================================================
            subessays.forEach(function (singleSubessay) {
                //removes subessays which are empty text
                if (singleSubessay.replace(/(\s|\n\r)*/g, '').length === 0) return;

                //--------------------------------------
                // //\\ splits the singleSubessay ...
                //--------------------------------------
                //      singleSubessay = proof|english precontent
                //             precontent = \nJSON*..*\n content
                //             JSON in singleSubessay is optional
                //
                //      below: ess_instructions[1] = logic_phase_id: claim, proof,
                //                                            theorems, neutral, ...
                //             ess_instructions[2] = aspect_id: english,... latin, ...
                //             ess_instructions[3] = precontent
                //https://stackoverflow.com/questions/2429146/
                //      javascript-regular-expression-single-space-character
                const ess_instructions =
                        singleSubessay.match(/^([^\|]*)\|([^\s]*)\s*\n([\s\S]*)$/);

                //ess_instructions[3] is text itself
                if (ess_instructions && ess_instructions[3]) {
                    const logic_phase_id = ess_instructions[1];
                    const aspect_id   = ess_instructions[2];
                    const precontent  = ess_instructions[3];

                    if (!aspectTurnedOn(aspect_id)) {
                        return;
                    }
                    const wIx         = precontent.indexOf("*..*");
                    let wHeader, bodyscript;
                    if (wIx > -1) {
                        wHeader = precontent.substring(0, wIx-1);
                        bodyscript = precontent.substring(wIx+4);
                    } else {
                        bodyscript  = ess_instructions[3];
                    }

                    //converts essayion's-header-script to header-js-object,
                    //will be attached to essay-section only at the very end of this loop,
                    //assumes if wHeader exists, it must be valid JSON,
                    const essayHeader = wHeader ? JSON.parse(wHeader) : {};

                    //===============================================================
                    // //\\ sets initial amode
                    //===============================================================
                    sn(logic_phase_id, exegs);
                    const aspExeg     = sn(aspect_id, exegs[logic_phase_id]);

                    //group of "objectivied"-subessays === group of subexegs,
                    //subexeg is to be further structured,
                    const subexegs    = sn('subexegs', aspExeg, []);

                    const subexegsIx  = subexegs.length;

                    //..................................................
                    //normalizes subessay id:
                    sn('subessay', essayHeader, subexegsIx + '');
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
                                        subessayId = essayHeader.subessay;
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
                    //      essayHeader, 'fixed-colors' to topicColors_repo
                    //      for entire lemma
                    const wwfc = haz(essayHeader, 'fixed-colors');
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
                    // //\\ does index bodyscript and essayHeader
                    //---------------------------------------------------------
                    const subexeg = {
                        bodyscript,
                        essayHeader,
                    };
                    const subessay2subexeg = sn('subessay2subexeg', aspExeg);

                    subessay2subexeg[essayHeader.subessay] = subexeg;

                    subexegs.push(subexeg);
                    //---------------------------------------------------------
                    // \\// does index bodyscript and essayHeader
                    //---------------------------------------------------------
                }
                //--------------------------------------
                // \\// splits the singleSubessay ...
                //--------------------------------------
            });

            //---------------------------------------------
            // //\\ adds dummy aspects (placeholders)
            //---------------------------------------------
            ///     letting other therorions to script
            ///     this aspect_id in book's text
            eachprop(exegs, (exeg, exeg_id) => {
                eachprop(exeg, (aspect, asp_id) => {
                    eachprop(exegs, (exegToFill, fill_id) => {
                        if (has(exegToFill, asp_id)) return;
                        const aspExeg = exegToFill[asp_id] = {};
                        const subexegsIx  = 0;
                        const essayHeader = { subessay: subexegsIx + '' };
                        const subexeg = {
                            bodyscript: '',
                            essayHeader,
                        };
                        const subessay2subexeg = sn('subessay2subexeg', aspExeg);
                        subessay2subexeg[essayHeader.subessay] = subexeg;
                        aspExeg.subexegs = [subexeg];
                    });
                });
            });
            //---------------------------------------------
            // \\// adds dummy aspects (placeholders)
            // \\// splits text to subessays
            //=========================================================


            //===========================================================
            /// collect BgImg, set Menu, dec Point_parentClasses
            ///     continues to spawn exegs after all exegs placeholders
            ///     have been established from parser
            //===========================================================
            sconf.asp8theor_menus = {};

            eachprop(exegs, (exAspects, logic_phase_id) => {
                eachprop(exAspects, (exAspect, aspect_id) => {
                    exAspect.subexegs.forEach((subex, subexId) => {
                        const essayHeader = subex.essayHeader;
                        doesAddStudyModelIfNew(essayHeader, subex);

                        ///we need menu and classes only once per theor-aspect pair
                        if (subexId === 0) {
                            //.not elegant: should be in "logic_phase" loop, not in child loop,
                            setMenu(logic_phase_id, 'logic_phase', essayHeader);

                            setMenu(aspect_id, 'aspect', essayHeader);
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

                        ///scans all subessays ( not only subessay-0 ),
                        ///finds default, and places this
                        ///subessay into subessay's-parent default
                        ///
                        ///for some reason, essay-section memorizes parent-header if
                        ///parent is an effective default
                        ///remembers default for easy access
                        if (haz(essayHeader, "default") === '1') {
                            //todm ... name "default" is very unlucky, do change it ...
                            exAspect["default"] = subex;
                        }
                    });
                });
            });


            prepare8do_LANDING_VI_and_beyond___cb();
            //todo do resolve this construct in CSS ... it may be make
            //extra specifity and removing this set will change this specifity and
            //damage the application
            return;


            //=======================================
            // //\\ parses and sets menu
            //=======================================
            function setMenu(leafId, mcat_id, essayHeader) {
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
                const men = sconf.asp8theor_menus[mcat_id] = sconf.asp8theor_menus[mcat_id] ||
                     {  list: [],
                        duplicates: {}  //todm: this repeats parts of "exegs" ... proliferation
                     };
                if (!men.duplicates[leafId]) {
                    const menuItem = { id: leafId };
                    men.duplicates[leafId] = menuItem;
                    men.list.push(menuItem);
                    if (mcat_id === 'logic_phase') {
                        sDomN.logic_phaseMenuMembersCount =
                            (sDomN.logic_phaseMenuMembersCount || 0) + 1;
                    } else if (mcat_id === 'aspect') {
                        sDomN.aspectionMenuMembersCount =
                            (sDomN.aspectionMenuMembersCount || 0) + 1;
                    }
                }


                ///at least one caption should exist among twin aspects
                if (haz(essayHeader, 'menuCaption') && mcat_id === 'aspect') {
                    men.duplicates[leafId].caption = essayHeader.menuCaption;
                    men.duplicates[leafId].studylab = essayHeader.studylab;
                }
                if (essayHeader.logic_phaseCaption && mcat_id === 'logic_phase') {
                    men.duplicates[leafId].caption = essayHeader.logic_phaseCaption;
                }
            }
            //=======================================
            // \\// parses and sets menu
            //=======================================


            // //\\ bg images
            /// collects all possible background images racks

            //******************************************************
            //puts bg image into subex for consumption in sim scene,
            //imgId is === "empty" or "path-to-image-in-img-folder":
            //      see this below: stdMod.imgRk.srcParsed = src,
            //******************************************************
            function doesAddStudyModelIfNew(essayHeader, subex) {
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
                const headerHasImage = has(essayHeader, 'mediaBgImage');
                const imgInSconf = haz(sconf, 'mediaBgImage');
                let imgId;
                if (headerHasImage) {
                    const imgInHeader = essayHeader.mediaBgImage;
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
