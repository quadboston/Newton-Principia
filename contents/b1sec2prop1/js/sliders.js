(function () {
    const { sn, $$, sv, globalCss, sconf, sDomF, ssF,
            toreg, rg, amode, stdMod } =
        window.b$l.apptree({ stdModExportList: {
            createsTimeSlider,
            createsDtSlider,
        } });
    return;


    //----------------------------------------
    // //\\ makes up time slider
    //      creates slider only once per
    //      app model creation;
    //----------------------------------------
    function createsTimeSlider() {
        const drawsPoint = ssF.drawsPoint;
        const drawsLine = ssF.drawsLine;

        //=========================================
        // //\\ slider api pars
        //=========================================
        const slCaption0   = 'time';
        const sliderId    = 'time';

        ///will be overridden with tp-color if any:
        const COLOR         = sDomF.getFixedColor(sliderId);
        //=========================================
        // \\// slider api pars
        //=========================================

        //:spawns api pars
        const sliderName    = 'timeSlider';

        //leaving this as toolsSliders breaks sliders, needs
        //split from generic slider framework,
        const toolsSliders_    = sn('toolsSliders_', stdMod, []);
        const sliderIx        = toolsSliders_.length;
        toolsSliders_.push(sliderName);

        const start_rgid  = 'railsStart_' + sliderId;
        const end_rgid    = 'railsEnd_'   + sliderId;
        const rails_rgid  = 'slider_'     + sliderId;
        const tpId        = sliderId;
        const tptpId      = 'tp-' + tpId;

        //----------------------------------------------------------------------------
        // //\\ in model units and reference system
        //----------------------------------------------------------------------------
        const startX            = (-sconf.originX_onPicture +
                                    sconf.innerMediaWidth *
                                    sconf.SLIDERS_OFFSET_X
                                ) * sconf.inn2mod_scale;
        const endX              = startX + sconf.innerMediaWidth *
                                            sconf.SLIDERS_LENGTH_X *
                                            sconf.inn2mod_scale;
        let startY            = sconf.originY_onPicture
                                        - sconf.innerMediaHeight
                                        + sconf.SLIDERS_OFFSET_Y
                                        - (sliderIx
                                            ) * sconf.GENERIC_SLIDER_HEIGHT_Y
                                        + sconf.SLIDERS_LEGEND_HEIGHT
                                ;
        startY *= sconf.inn2mod_scale;
        //----------------------------------------------------------------------------
        // \\// in model units and reference system
        //----------------------------------------------------------------------------

        //:spawns api pars
        const startPos          = [startX, startY];
        const endPos            = [endX, startY];

        //--------------------------------------------------------
        // //\\ slider api
        //--------------------------------------------------------
        const api = toreg(sliderName)();
        api.pos         = [startX, startY];
        api.railsLength = endX - startX; //in model units
        api.pcolor      = COLOR;
        api.slCaption   = slCaption0;

        //-------------------------------------
        // //\\ adds helpers
        //-------------------------------------
        toreg(start_rgid)('pos', startPos);
        toreg(end_rgid)('pos', endPos);
        const railsStart = drawsPoint(
            start_rgid,
            { fill: COLOR, tpclass: tpId, cssClass: 'tofill tostroke', }
        );
        const railsEnd = drawsPoint(
            end_rgid,
            { fill: COLOR, tpclass: tpId, cssClass: 'tofill tostroke', }
        );
        ///draws rails
        ///if tpclass does exist, it apparently overrides stroke and
        ///some other styles,
        const rails = drawsLine(
                rails_rgid,
                [railsStart, railsEnd],
                { stroke: COLOR,
                'stroke-width': 3,
                tpclass: tpId,
                cssClass: 'tofill tostroke',
                }
        );
        $$.wrap(rails.svgel).addClass(tptpId);
        //-------------------------------------
        // \\// adds helpers
        //-------------------------------------

        //------------------------------------------------
        // //\\ makes svg representation of api
        //      as a point, adds medpos to api
        //-------------------------------------
        const wwrack = drawsPoint(
            sliderName,
            {
                cssClass: 'tostroke',
                stroke: COLOR,
                'stroke-width': 3,
                fill: 'white',
                r: 5,
                tpclass: tpId,
            }
        );
        //.overrides tp - machinery suppressed opacity,
        //.the handler must be solid,
        wwrack.svgel.style['fill-opacity'] = '1';
        //-------------------------------------
        // \\// makes svg representation of api
        //--------------------------------------------------------

        /// adds text to api-GUI
        api.text_svg = sv.printText({
            parent: stdMod.mmedia,
            text: sliderId,
            'stroke-width': 1,
            style: {
                'font-family': 'var(--default-font)',
                'font-size': sconf.GENERIC_SLIDERS_FONT_SIZE +'px',
                'stroke-width': 1,
            },
        });
        $$.wrap(api.text_svg).addClass('tp-time');
        globalCss.add(`
                .bsl-simscene svg text.${tptpId} {
                    stroke          : ${COLOR};
                    fill            : ${COLOR};
                }
            `,
            'svg-text-special'
        );
        api.move_2_updates      = dragsTime;
        api.processDownEvent    = remembersTime;
        api.modPos_2_GUI        = ssF.modPos_2_GUI;
        api.stdMod              = stdMod;
        api.updatesTimeSlider = updatesTimeSlider;
        //-------------------------------------
        // \\// slider api
        //--------------------------------------------------------

        const rgX = api; //rg.timeSlider;
        ///this sub is defined in full-app/lib/custom-slider.js module
        ssF.rgXSlider__2__dragwrap_gen_list({
            rgX,
            orientation: 'axis-x',
        });
        return;

        ///this function does "minor" update: it does not
        ///recalculate the evolution, but
        ///  sets slider position and
        ///  shows evolution corresponding to time;
        function updatesTimeSlider() {
            const rawTime = api.value;

            //interpolates slider GUI position
            const sliderXpos =
                    railsStart.pos[0] +
                    rawTime / sconf.timeRange * api.railsLength;
            api.pos = [sliderXpos, railsStart.pos[1]];

            //does what it says, no extra calculations
            countsSteps();

            api.slCaption = slCaption0 + ' = ' +
                            rg.displayTime.value;
            //at curr. ver.,
            //    does pos to GUI, does slCaption
            api.modPos_2_GUI();

            //perpendicular and point "T"
            //they depend on slider-time, this is why their math model pos
            //updates here and not in model_upcreate()
            stdMod.placesPerpendicular();

            //at the end of job, runs application-provided callback
            stdMod.showsCurrentShapes();
            stdMod.updatesLegend();
            if (ssF.mediaModelInitialized) {
                stdMod.medD8D && stdMod.medD8D.updateAllDecPoints();
            }
        };
    }
    //----------------------------------------
    // \\// makes up time slider
    //----------------------------------------

    ///must be in contex of pointWrap ( like this = rg.B )
    function remembersTime() {
        this.achieved.achieved = this.value;
    }

    ///move_2_val8gui8cb
    ///todm: this sub should be automatically throttled
    function dragsTime(move_in_model) {
        const api = this;
        amode.userControl = 'diagram';
        sDomF.detected_user_interaction_effect();

        //sets preliminary time:
        const newTime = api.achieved.achieved +
                            move_in_model[0] /
                            api.railsLength *
                            sconf.timeRange;
        //sets value:
        stdMod.setsTime(newTime);

        stdMod.media_upcreate();
        //this slider does not affect path calculation
        //======================================================
    }

    function countsSteps() {
        const ctime    = rg.timeSlider.value;

        //*****************************************************
        // //\\ establishes master step, main step, and substep
        //      quartersDone   = 0,1,2,3,  4,5,6,7,  8,9,10,11, ...
        //      quarter = 0,1,2,3,  0,1,2,3,  0,1, 2, 3, ...
        //      stepsDone    = 0,0,0,0,  1,1,1,1,  2,2, 2, 2, ...
        //      point     = A,A,A,A,  -,-,-,B,  -,-, C, C, ...
        //*****************************************************
        //full index = master index reached in orbit and logic:
        //virtual thing, just stretches time to better subdivide stepsDone
        const quartersDone = Math.floor(ctime * 4 / rg.dtSlider.value);
        rg.quartersDone = quartersDone;

        //local index = reached substep
        rg.quarter  = quartersDone%4;

        //cell index = main step of orbit =
        //number of completed orbit steps =
        const stepsDone      = (quartersDone - rg.quarter) / 4;

        //The following line caused some bugs, has been commented out,
        //and left for reference.  If the delta time slider is moved to the
        //left of its maximum eg. 0.73, then when the time slider is moved
        //to the left from its maximum, the time shown first increases
        //then decreases (eg. 9.43 to 10.15 then back to 9.43).
        //This caused similar increasing/decreasing issues for the “path step”
        //text in the Proof tab, and showing/hiding the last red force vector
        //in the model area.
        // stepsDone = Math.min( stepsDone, rg.pathPointsCount - 1 );
        rg.stepsDone = stepsDone;
        //*****************************************************
        // \\// establishes master step, main step, and substep
        //*****************************************************

        //sets granular time display increment during last proof step
        const stepsShown = (rg.quarter === 3 ? 1 : 0) + rg.stepsDone;
        rg.displayTime.value = (stepsShown * rg.dtSlider.value).toFixed(2);
    }

    //----------------------------------------
    // //\\ makes up time slider
    //      creates slider only once per
    //      app model creation;
    //----------------------------------------
    function createsDtSlider() {
        const drawsPoint = ssF.drawsPoint;
        const drawsLine = ssF.drawsLine;

        //=========================================
        // //\\ slider api pars
        //=========================================
        const sliderId    = 'dt';
        const tpId        = sliderId;
        const tptpId      = 'tp-' + tpId;
        const slCaption0  = '∆t';

        ///will be overridden with tp-color if any:
        const COLOR = sDomF.getFixedColor(sliderId);
        //=========================================
        // \\// slider api pars
        //=========================================

        //:spawns api pars
        const sliderName    = 'dtSlider';

        //leaving this as toolsSliders breaks sliders, needs
        //split from generic slider framework,
        const toolsSliders_    = sn('toolsSliders_', stdMod, []);
        const sliderIx        = toolsSliders_.length;
        toolsSliders_.push(sliderName);

        const api         = toreg(sliderName)();
        const rgX         = api;
        const start_rgid  = 'railsStart_' + sliderId;
        const end_rgid    = 'railsEnd_'   + sliderId;
        const rails_rgid  = 'slider_'     + sliderId;

        //-------------------------------------------------------------------------
        // //\\ in model units and reference system
        //-------------------------------------------------------------------------
        const startX            = (-sconf.originX_onPicture +
                                   sconf.innerMediaWidth *
                                   sconf.SLIDERS_OFFSET_X
                                ) * sconf.inn2mod_scale;
        const endX              = startX + sconf.innerMediaWidth *
                                         sconf.SLIDERS_LENGTH_X *
                                         sconf.inn2mod_scale;
        let startY            = sconf.originY_onPicture
                                        - sconf.innerMediaHeight
                                        + sconf.SLIDERS_OFFSET_Y
                                        - (sliderIx
                                          ) * sconf.GENERIC_SLIDER_HEIGHT_Y
                                        + sconf.SLIDERS_LEGEND_HEIGHT
                                ;
        startY *= sconf.inn2mod_scale;
        //--------------------------------------------------------------------------
        // \\// in model units and reference system
        //--------------------------------------------------------------------------


        //:spawns api pars
        const startPos          = [startX, startY];
        const endPos            = [endX, startY];
        toreg(start_rgid)('pos', startPos);
        toreg(end_rgid)('pos', endPos);

        //--------------------------------------------------------
        // //\\ slider api
        //--------------------------------------------------------
        api.pos         = [startX, startY];
        api.railsLength = endX - startX; //in model units
        api.pcolor      = COLOR;
        api.slCaption   = slCaption0;

        //-------------------------------------
        // //\\ adds helpers
        //-------------------------------------
        const railsStart = drawsPoint(
            start_rgid,
            { fill: COLOR, tpclass: tpId, cssClass: 'tofill tostroke', }
        );
        const railsEnd = drawsPoint(
            end_rgid,
            { fill: COLOR, tpclass: tpId, cssClass: 'tofill tostroke', }
        );
        ///draws rails
        ///if tpclass does exist, it apparently overrides stroke and
        ///some other styles,
        const rails = drawsLine(
             rails_rgid,
             [railsStart, railsEnd],
             { stroke: COLOR,
               'stroke-width': 3,
               tpclass: tpId,
               cssClass: 'tofill tostroke',
             }
        );
        $$.wrap(rails.svgel).addClass(tptpId);
        //-------------------------------------
        // \\// adds helpers
        //-------------------------------------


        //------------------------------------------------
        // //\\ makes svg representation of api
        //      as a point, adds medpos to api
        //-------------------------------------
        drawsPoint(
            sliderName,
            {
                cssClass: 'tostroke',
                stroke: COLOR,
                'stroke-width': 3,
                fill: 'white',
                r: 5,
                tpclass: tpId,
            }
        //.overrides tp - machinery suppressed opacity,
        //.the handler must be solid,
        ).svgel.style['fill-opacity'] = '1';
        //-------------------------------------
        // \\// makes svg representation of api
        //--------------------------------------------------------

        /// adds text to api-GUI
        api.text_svg = sv.printText({
            parent: stdMod.mmedia,
            text: sliderId,
           'stroke-width': 1,
            style: {
                'font-family': 'var(--default-font)',
                'font-size': sconf.GENERIC_SLIDERS_FONT_SIZE +'px',
                'stroke-width': 1,
            },
        });
        //todmm ... patch ... adds tp dimming machinery
        $$.wrap(api.text_svg).addClass(tptpId);
        globalCss.add(`
                .bsl-simscene svg text.${tptpId} {
                    stroke          : ${COLOR};
                    fill            : ${COLOR};
                }
            `,
            'svg-text-special'
        );

        api.move_2_updates      = dragsDt;
        api.processDownEvent    = remembersDt;
        api.modPos_2_GUI        = ssF.modPos_2_GUI;
        api.stdMod              = stdMod;
        api.value                 = sconf.initialTimeStep;
        api.updatesDtSlider   = updatesDtSlider;
        //-------------------------------------
        // \\// slider api
        //--------------------------------------------------------

        ///this sub is defined in full-app/lib/custom-slider.js module
        ssF.rgXSlider__2__dragwrap_gen_list({
            rgX,
            orientation: 'axis-x',
        });
        return;


        ///this function does "minor" update: it does not
        ///recalculate the evolution, but
        ///  sets slider position and
        ///  shows evolution corresponding to time;
        function updatesDtSlider() {
            const rawDeltaT = api.value;
            //-----------------------------------------------------
            // //\\ corrects pos and updates slider's GUI
            //-----------------------------------------------------
            //interpolates slider GUI position
            const sliderXpos =
                 railsStart.pos[0] +
                 rawDeltaT / sconf.initialTimeStep * api.railsLength;
            api.pos = [sliderXpos, railsStart.pos[1]];

            api.slCaption = slCaption0 + ' = ' + api.value.toFixed(2);
            //at curr. ver., does what it says: pos to GUI
            ///updates media position of svg-shape from
            ///model position of this shape;
            ///also updates text-caption if any of this shape;
            api.modPos_2_GUI();
            //-----------------------------------------------------
            // \\// corrects pos and updates slider's GUI
            //-----------------------------------------------------

            if (ssF.mediaModelInitialized) {
                stdMod.medD8D && stdMod.medD8D.updateAllDecPoints();
            }
        };
    }
    //----------------------------------------
    // \\// makes up time slider
    //----------------------------------------

    ///must be in contex of pointWrap ( like this = rg.B )
    function remembersDt() {
        this.achieved.achieved = this.value;
    }

    ///move_2_val8gui8cb
    ///todm: this sub should be automatically throttled
    function dragsDt(move_in_model) {
        const api = this;
        sDomF.detected_user_interaction_effect();

        //sets preliminary time:
        let newdt = api.achieved.achieved +
                            move_in_model[0] /
                            api.railsLength *
                            sconf.initialTimeStep;
        newdt = Math.max(sconf.minTimeStep, Math.min(sconf.initialTimeStep, newdt));
        api.value = newdt;

        //sets the rest:
        stdMod.setsTime();
        stdMod.model_upcreate();
        stdMod.media_upcreate();
    }
})();
