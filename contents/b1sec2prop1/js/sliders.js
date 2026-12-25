// The sliders of the time and of the time step Δt, below the diagram.
(function () {
    const {
        $$, sv, globalCss, sconf, sDomF, ssF, toreg, rg, amode, stdMod,
    } = window.b$l.apptree({
        stdModExportList: { createsSliders, updatesSliders },
    });
    return;


    // called once, when the page loads
    function createsSliders() {
        createsSlider({
            name: 'timeSlider',
            topicId: 'time',
            row: 0,
            maxValue: sconf.timeRange,
            dragsTo: dragsTimeTo,
        });
        createsSlider({
            name: 'dtSlider',
            topicId: 'dt',
            row: 1,
            maxValue: sconf.initialTimeStep,
            dragsTo: dragsDtTo,
        });
    }

    // places the handles and writes the values; called at each drawing
    function updatesSliders() {
        const timeStep = rg.dtSlider.value;
        // the time shown is a whole number of time steps: a new step counts
        // from its last quarter, when the body appears at the next point
        const stepsShown = rg.stepsDone + (rg.quarter === 3 ? 1 : 0);
        updatesSlider(rg.timeSlider, 'time = ' + (stepsShown * timeStep).toFixed(2));
        updatesSlider(rg.dtSlider, '∆t = ' + timeStep.toFixed(2));
    }


    //==============================================
    // //\\ when the reader drags a handle
    //==============================================
    // the path stays the same
    function dragsTimeTo(value) {
        amode.userControl = 'diagram';
        stdMod.setsTime(value);
        stdMod.media_upcreate();
    }

    function dragsDtTo(value) {
        rg.dtSlider.value = Math.max(
            sconf.minTimeStep, Math.min(sconf.initialTimeStep, value));
        stdMod.model_upcreate();
        stdMod.media_upcreate();
    }
    //==============================================
    // \\// when the reader drags a handle
    //==============================================


    //==============================================
    // //\\ one slider
    //==============================================
    // Registers the slider as rg[name]. Its values go from 0, at the left end
    // of the rail, to maxValue; the current one is rg[name].value.
    // Positions are in the model's units, but stay in place when the reader
    // zooms the diagram.
    function createsSlider({ name, topicId, row, maxValue, dragsTo }) {
        const color = sDomF.getFixedColor(topicId);
        const { start, end } = railEnds(row);
        const slider = toreg(name)({
            pos: [...start],
            pcolor: color,
            stdMod,
            railStart: start,
            railLength: end[0] - start[0],
            maxValue,
        })();

        // rail
        const railOptions = {
            stroke: color,
            fill: color,
            tpclass: topicId,
            cssClass: 'tofill tostroke',
        };
        const ends = [['railsStart_', start], ['railsEnd_', end]].map(([prefix, pos]) => {
            toreg(prefix + topicId)('pos', pos);
            return ssF.drawsPoint(prefix + topicId, railOptions);
        });
        ssF.drawsLine('slider_' + topicId, ends, { ...railOptions, 'stroke-width': 3 });

        // handle
        ssF.drawsPoint(name, {
            cssClass: 'tostroke',
            stroke: color,
            'stroke-width': 3,
            fill: 'white',
            r: 5,
            tpclass: topicId,
        });
        slider.modPos_2_GUI = ssF.modPos_2_GUI;

        createsCaption(slider, topicId, color);
        makesDraggable(slider, dragsTo);
    }

    // the first row is right below the diagram
    function railEnds(row) {
        const startX = -sconf.originX_onPicture +
            sconf.innerMediaWidth * sconf.SLIDERS_OFFSET_X;
        const endX = startX + sconf.innerMediaWidth * sconf.SLIDERS_LENGTH_X;
        const y = sconf.originY_onPicture - sconf.innerMediaHeight +
            sconf.SLIDERS_LEGEND_HEIGHT + sconf.SLIDERS_OFFSET_Y -
            row * sconf.GENERIC_SLIDER_HEIGHT_Y;
        const scale = sconf.inn2mod_scale;
        return {
            start: [startX * scale, y * scale],
            end: [endX * scale, y * scale],
        };
    }

    function createsCaption(slider, topicId, color) {
        slider.text_svg = sv.printText({
            parent: stdMod.mmedia,
            text: topicId,
            'stroke-width': 1,
            style: {
                'font-family': 'var(--default-font)',
                'font-size': sconf.GENERIC_SLIDERS_FONT_SIZE + 'px',
                'stroke-width': 1,
            },
        });
        $$.wrap(slider.text_svg).addClass('tp-' + topicId);
        globalCss.add(`
                .bsl-simscene svg text.tp-${topicId} {
                    stroke          : ${color};
                    fill            : ${color};
                }
            `,
            'svg-text-special'
        );
    }

    // the shared code for dragging calls these two methods,
    // and keeps slider.achieved.achieved from the start to the end of a drag
    function makesDraggable(slider, dragsTo) {
        slider.processDownEvent = () => {
            slider.achieved.achieved = slider.value;
        };
        // move: from the start of the drag, in the model's units
        slider.move_2_updates = move => {
            sDomF.detected_user_interaction_effect();
            dragsTo(slider.achieved.achieved +
                move[0] / slider.railLength * slider.maxValue);
        };
        ssF.rgXSlider__2__dragwrap_gen_list({ rgX: slider, orientation: 'axis-x' });
    }

    function updatesSlider(slider, caption) {
        const { railStart, railLength, value, maxValue } = slider;
        slider.pos = [railStart[0] + value / maxValue * railLength, railStart[1]];
        slider.slCaption = caption;
        slider.modPos_2_GUI();
    }
    //==============================================
    // \\// one slider
    //==============================================
})();
