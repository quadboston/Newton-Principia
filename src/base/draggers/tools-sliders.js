(function () {
    var {
        sn, $$, has, haz, sv, globalCss,
        sconf, ssF, sDomF, rgtools, topos, toreg,
        stdMod, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            createSliderPlaceholder_media_scale,
            createSliderPlaceholder_thickness,
            inits_tools_sliders,
            modPos_2_GUI,
            toogle_detectablilitySliderPoints4Tools,
        },
    });
    return;


    ///----------------------------------------
    /// creates slider only once per
    /// app model creation;
    ///----------------------------------------
    function createSliderPlaceholder_media_scale() {
        var magnit = 'media_scale';
        var media_scale_value = haz(rg[magnit], 'value') || 1;
        toreg(magnit)('value', media_scale_value);

        sliderTemplate({
            magnit,
            sliderCaption: 'scale',
            cssClsKey: ' ' + magnit,
            max_magnit: 100,
            min_magnit: 0.2,
            SUGGESTED_COLOR: "#999999",
            magnitude2app: scale2app,
        });
    }

    function scale2app(magnit_api, newValue,) {
        magnit_api.value = newValue;
        ssF.setsZoom(magnit_api.value,);
    }


    function createSliderPlaceholder_thickness() {
        var magnit = 'thickness';
        toreg(magnit)('value', 2);

        sliderTemplate({
            magnit,
            sliderCaption: magnit,
            cssClsKey: ' ' + magnit,
            max_magnit: 30,
            min_magnit: 1,
            SUGGESTED_COLOR: "#999999",
            magnitude2app: thickness2app,
        });
    }


    function thickness2app(magnit_api, newValue) {
        //==========================================
        // //\\ sets magnit_api to specified elements
        //==========================================
        magnit_api.value = newValue;

        //todm ... this pollutes css by stacking the same keys
        //         on top of each other: (the last-one takes an effect) and
        //         interferes with other slieder css
        globalCss.add(`
            .tofill.tostroke.thickable,
            .thickable.tostroke {
                stroke-width : ${newValue.toFixed()};
            }
        `);
        //==========================================
        // \\// sets magnit_api to specified elements
        //==========================================
    }


    ///to inject slider near bottom of svgScene, below svgDiagram,
    function sliderTemplate({
        //apparently comes from word "magnitude" or "value"
        magnit,             //=pname of magnit_api = rg[ magnit ];
        sliderCaption,
        cssClsKey,
        max_magnit,
        min_magnit,
        SUGGESTED_COLOR,
        magnitude2app,
    }) {
        var range_magnit    = max_magnit - min_magnit;
        var toolsSliders    = sn('toolsSliders', stdMod, []);
        var sliderIx        = toolsSliders.length;
        toolsSliders.push(magnit);

        //----------------------------------------------------------------------------
        // //\\ in model units and reference system
        //----------------------------------------------------------------------------
        customSlidersAbove    = haz(stdMod, 'railsCustomSlidersCount') || 0;
        var startX            = (-sconf.originX_onPicture +
                                   sconf.innerMediaWidth *
                                   sconf.SLIDERS_OFFSET_X
                                ) * sconf.inn2mod_scale;
        //this is in model units and startY will be too,
        var endX              = startX + sconf.innerMediaWidth *
                                         sconf.SLIDERS_LENGTH_X *
                                         sconf.inn2mod_scale;
        //first, do count startY in inner-units, but in
        //model-direction sign,
        var startY            = sconf.originY_onPicture
                                        - sconf.innerMediaHeight
                                        + sconf.SLIDERS_OFFSET_Y
                                        - (sliderIx
                                            + customSlidersAbove
                                          ) * sconf.GENERIC_SLIDER_HEIGHT_Y
                                        + sconf.SLIDERS_LEGEND_HEIGHT
                                ;
        //second, do convert startY to model units,
        //no Y-sign correction is required,
        var startY            = startY * sconf.inn2mod_scale;

        //in model units:
        var railsLength       = endX - startX;
        var startPos          = [startX, startY];
        var endPos            = [endX, startY];
        //----------------------------------------------------------------------------
        // \\// in model units and reference system
        //----------------------------------------------------------------------------

        //----------------------------------------------------------------------------
        // //\\ slider object
        //----------------------------------------------------------------------------
        //sets registry
        topos('sliderStart_' + magnit, startPos);
        topos('sliderEnd_' + magnit, endPos);

        var sliderStart_rg = ssF.drawsPoint(
                'sliderStart_' + magnit,
                { fill: '#9999dd', tpclass: magnit, cssClass: 'tofill tostroke', },
        );
        var sliderEnd_rg = ssF.drawsPoint(
                'sliderEnd_' + magnit,
                { fill: '#9999dd', tpclass: magnit, cssClass: 'tofill tostroke', },
        );
        ///draws rails
        var slider_rg = ssF.drawsLine(
             'slider-' + magnit,
             [sliderStart_rg, sliderEnd_rg],
             {
                stroke: SUGGESTED_COLOR,
                'stroke-width': 3,
                tpclass: magnit,
                cssClass: 'tofill tostroke',
             },
        );
        $$.wrap(slider_rg.svgel).addClass('tp-' + magnit);
        //----------------------------------------------------------------------------
        // \\// slider object
        //----------------------------------------------------------------------------


        //----------------------------------------------------------------------------
        // //\\ slider api
        //----------------------------------------------------------------------------
        var magnit_api                  = rg[magnit];
        magnit_api.stdMod               = stdMod;
        magnit_api.ignore_hideD8Dpoint_for_CSS = true;

        //-------------------------------------------------
        // //\\ pos to pointy
        //-------------------------------------------------
        value2validate2pos(magnit_api.value);
        ssF.drawsPoint(
            magnit,
            {
                cssClass: 'tostroke' + cssClsKey,
                stroke: SUGGESTED_COLOR,
                'stroke-width': 2,
                fill: 'white',
                r: 5,
                tpclass: magnit,
            },
        );
        //-------------------------------------------------
        // \\// pos to pointy
        //-------------------------------------------------

        //-------------------------------------------------
        // //\\ text_svg
        //-------------------------------------------------
        magnit_api.text_svg = sv.printText({
            parent: stdMod.svgScene,
            text: sliderCaption,
            style: { 'font-size': sconf.GENERIC_SLIDERS_FONT_SIZE +'px' },
           'stroke-width': 1,
            stroke: SUGGESTED_COLOR,
            fill: SUGGESTED_COLOR,
        });
        $$.wrap(magnit_api.text_svg).addClass('tp-' + magnit);
        //-------------------------------------------------
        // \\// text_svg
        // \\// slider api
        //----------------------------------------------------------------------------


        modPos_2_GUI(magnit_api);


        //----------------------------------------------------------------------------
        // //\\ slider methods api
        //----------------------------------------------------------------------------
        magnit_api.move_2_updates               = move_2_updates;
        magnit_api.value2validate2pos           = value2validate2pos;
        magnit_api.modPos_2_GUI                 = modPos_2_GUI;
        //----------------------------------------------------------------------------
        // \\// slider methods api
        //----------------------------------------------------------------------------
        return;


        function pos2value__8__m8m_upcreate(new_modelPos) {
            var newValue = (max_magnit - min_magnit) * (new_modelPos[0] - startX) /
                             railsLength + min_magnit;
            if (newValue < min_magnit || newValue > max_magnit) return;

            magnitude2app(magnit_api, newValue,);

            magnit_api.pos[0] = new_modelPos[0];
            magnit_api.modPos_2_GUI();
            stdMod.model8media_upcreate();
        }


        function value2validate2pos(val) {
            if (val < min_magnit || val > max_magnit) return;
            var handleXpos  = (val - min_magnit) /
                                range_magnit * railsLength + startX;
            magnit_api.pos  = [handleXpos, startY];
            return true; //true === validated
        }

        ///move_2_val8gui8cb
        function move_2_updates(achieved, move_in_model) {
            var new_modelPos = [
                    achieved[0] + move_in_model[0],
                    achieved[1] + move_in_model[1],
                ];
            //sets the rest:
            pos2value__8__m8m_upcreate(new_modelPos);
        }
    }


    ///updates media position of svg-shape from
    ///model position of this shape;
    ///also updates text-caption if any of this shape;
    ///needs arg or "this"
    function modPos_2_GUI(api) {
        api = api || this;
        var stdMod = api.stdMod;
        api.medpos = ssF.modelToUnzoomedMedia(api.pos,);
        sv.createsOrUpdates({
            svgel: api.svgel,
            parent: stdMod.svgScene,
            cx: api.medpos[0],
            cy: api.medpos[1],
        });
        api.text_svg.setAttributeNS(null, 'x', api.medpos[0]-8);
        let txtPosY = sconf.GENERIC_SLIDER_HEIGHT_Y *
                      (haz(sconf, 'SLIDER_TEXT_POZ_Y_FACTOR') || 0.8);
        api.text_svg.setAttributeNS(null, 'y', api.medpos[1] + txtPosY);
        if (has(api, 'slCaption')) {
            ///updates GUI caption
            api.text_svg.textContent = api.slCaption;
        }
    };


    ///fixes slider pointer detectibility upon mode
    function toogle_detectablilitySliderPoints4Tools() {
        var toolsSliders = sn('toolsSliders', stdMod, []);
        toolsSliders.forEach(slname => {
            var sl = rg[slname];
            sl.hideD8Dpoint = haz(rgtools, 'value') === 'on' ? false : true;
        })
    }


    ///==========================================
    /// inits drag points
    ///==========================================
    function inits_tools_sliders(medD8D,) {
        var toolsSliders = sn('toolsSliders', stdMod, []);
        toolsSliders.forEach(slname => {
            createDragger(medD8D, slname,);
        });
    };


    function createDragger(medD8D, magnitude,) {
        var pointWrap = rg[magnitude];
        //:sets dragger handle color
        pointWrap.spinnerClsId = 'tp-' + magnitude;
        //todm ... not straight
        pointWrap.dragDecorColor = pointWrap.svgel.getAttribute('stroke');
        var argc = {
            pointWrap,
            doProcess,
        };
        medD8D.pointWrap_2_dragWrap_BSLd8d2PIPE(argc);
        return;

        function doProcess(
            //see: **api-doProcessWrap
            arg
        ) {
            var pointWrap = arg.pointWrap;
            var ach = pointWrap.achieved;
            switch (arg.down_move_up) {
                case 'down':
                     ach.achieved = [pointWrap.pos[0], pointWrap.pos[1]];
                     break;
                case 'move':
                    sDomF.hideBookPicture();
                    var mscale = sDomF.mediaUnitsPerCssPixel() / sconf.originalMod2inn_scale;
                    var move_in_model = [ //move in model units
                            arg.surfMove[0] * mscale,
                            arg.surfMove[1] * mscale,
                        ];
                    pointWrap.move_2_updates(
                        ach.achieved,
                        move_in_model,
                    );
                    break;
            }
        }
    }
})();
