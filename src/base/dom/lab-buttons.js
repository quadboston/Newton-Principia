(function () {
    const {
        ns, $$,
        fapp, sconf,
        sDomF, sDomN,
        amode,
        ssF,
        stdMod, rg,
        rgtools,
    } = window.b$l.apptree({
    });
    sDomF.createsLabButtons = createsLabButtons;
    return;


    function createsLabButtons() {
        //..........................
        // //\\ change-tools button
        //..........................
        $$
            .create('div')
            .addClass('change-tools-button')
            .html("tools")
            .to(sDomN.topMediaControls$)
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
                .to(sDomN.topMediaControls$)
                .on('click', () => {
                    if (sDomN.captureButton$.getHtml().indexOf('capture') > -1) {
                        //------------------------------------------------
                        // //\\ do wrap into capture-method or refactor
                        //------------------------------------------------
                        const ast = {};
                        ///non-rg property: media center:
                        ///todm: legalize;
                        const mcenter = ns.haz(rg, 'diagram-panner');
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
                .to(sDomN.topMediaControls$)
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
    }
})();
