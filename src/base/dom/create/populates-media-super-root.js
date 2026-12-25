(function () {
    var {
        ns, $$,
        fapp, fconf, sconf,
        fmethods,
        sDomF, sDomN,
        amode,
        ssF,
        stdMod, rg,
        rgtools,
    } = window.b$l.apptree({});
    fmethods.populate_mediaSuperRoot = populate_mediaSuperRoot;
    fmethods.cre__medRootDetails = cre__medRootDetails;
    return;


    //=========================================================
    /// create LemmaDom
    //=========================================================
    function populate_mediaSuperRoot() {
        //--------------------------
        // //\\ top media controls
        //--------------------------
        var topMediaControls$ = sDomN.topMediaControls$ = $$.create('div')
            .addClass('top-media-controls highlight-text-disabled')
            .to(sDomN.simSScene$)
            ;
        var wwHelpOnTop$ = sDomN.helpBoxAboveMedia$ = $$.create('div')
            .addClass('help-box')
            .to(topMediaControls$())
            ;

        //..........................
        // //\\ change-tools button
        //..........................
        $$
            .create('div')
            .addClass('change-tools-button')
            .html("tools")
            .to(topMediaControls$())
            .on('click', () => {
                rgtools.value = rgtools.value === 'on' ? 'off' : 'on';
                if (rgtools.value === 'on') {
                    fapp.fappRoot$.addClass('rgtools');
                } else {
                    fapp.fappRoot$.removeClass('rgtools');
                }
                stdMod.model8media_upcreate?.();
            })
            ;
            rgtools.value = 'off'
            fapp.fappRoot$.removeClass('rgtools');
        //..........................
        // \\// change-tools button
        //..........................

        //..........................
        // //\\ sets capture button
        //..........................
        if (sconf.enableCapture) {
            sDomN.captureButton$ = $$
                .create('div')
                .addClass('capture-button')
                .html("capture")
                .to(topMediaControls$())
                .on('click', () => {
                    if (sDomN.captureButton$.getHtml().indexOf('capture') > -1) {
                        //------------------------------------------------
                        // //\\ do wrap into capture-method or refactor
                        //------------------------------------------------
                        var ast = {};
                        ///non-rg property: media center:
                        ///todm: legalize;
                        var mcenter = ns.haz(rg, 'diagram-panner');
                        if (mcenter) {
                            ns.paste(ast, {
                                'diagram-panner': { achieved: mcenter.achieved },
                                subessay: amode.subessay,
                            });
                        }
                        (
                            ns.haz(stdMod, 'captureAState') ||
                            ns.haz(ssF, 'captureAState') ||
                            ssF.captureAState_generic
                        )(ast);
                        //------------------------------------------------
                        // \\// do wrap into capture-method or refactor
                        //------------------------------------------------


                        fapp.captureWind.openWindow();
                        sDomN.captureButton$.html('close');
                    } else {
                        fapp.captureWind.closeWindow();
                        sDomN.captureButton$.html('capture');
                    }
                })
                ;
            //todm: simplify: this line has a side effect =
            //side effect = creates capturer functions
            sDomF.createsCaptureWindow();
        }
        //..........................
        // \\// sets capture button
        //..........................

        //..........................
        // //\\ sets studylab button
        //..........................
        if (sconf.enableStudylab) {
            sDomN.enableStudylab$ = $$
                .create('div')
                .addClass('studylab-button')
                .attr('title', 'tools and theory to study and experiment')
                .html("lab")
                .to(topMediaControls$())
                .css('display', 'block')
                .on('click', () => {
                    if (sDomN.enableStudylab$.getHtml().indexOf('close lab') === -1) {
                        sDomN.enableStudylab$.html('close lab');
                        fapp.fappRoot$.addClass('studylab');
                    } else {
                        fapp.fappRoot$.removeClass('studylab')
                        sDomN.enableStudylab$.html('lab');
                    }
                })
                ;
        }
        //..........................
        // \\// sets studylab button
        //..........................

        var idleHelpButton$ = $$
            .create('img')
            .addClass("model-help") //todm ... non-elegant ... spread of CSS
            .attr('src', fconf.engineImg + "/lightbulb.svg")
            .attr('alt', "Hover over the diagram to interact")
            .to(wwHelpOnTop$())
            ;
        if (ns.has(fconf.appDecor, 'idleHelpButtonTooltip')) {
            idleHelpButton$.attr('title', fconf.appDecor.idleHelpButtonTooltip);
        }

        $$
            .create('span')
            .addClass("help-box__text")
            .html(fconf.appDecor.helpButtonCaption)
            .to(wwHelpOnTop$())
            ;
        //--------------------------
        // \\// top media controls
        //--------------------------
    }


    //Loads the book's picture. The app start waits for it, so an empty
    //picture is loaded where there is none.
    function cre__medRootDetails(bgImagesAreLoaded_cb) {
        const { imgRk } = stdMod;
        imgRk.dom$().onload = bgImagesAreLoaded_cb;
        imgRk.dom$
            .addClass('bsl-bg-image')
            .attr('draggable', 'false')
            .to(stdMod.simScene)
            .attr('src', imgRk.src);
    }
})();
