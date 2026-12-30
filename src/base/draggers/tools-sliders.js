// The sliders of the zoom and of the line thickness, below the diagram.
// They show while the "tools" button of the lab is on (see lab-buttons.js).
// Zooming with the mouse wheel goes through the zoom slider, too.
//
// Prop 1 has sliders of its own, which use sliderRailEnds and drawSlider.
(function () {
    const {
        $$, haz, has, nssvg, globalCss,
        sconf, ssF, sDomF, rgtools, topos, toreg,
        stdMod, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            createToolsSliders,
            updateToolsSliders,
            setToolsSlider,
            sliderRailEnds,
            drawSlider,
        },
    });
    const COLOR = '#999999';
    const sliders = [];
    return;


    function createToolsSliders() {
        createSlider({
            name: 'media_scale',
            caption: 'scale',
            minValue: 0.2,
            maxValue: 100,
            // a captured state may have set the value
            value: haz(rg.media_scale, 'value') || 1,
            applyValue: ssF.setsZoom,
        });
        createSlider({
            name: 'thickness',
            caption: 'thickness',
            minValue: 1,
            maxValue: 30,
            value: 2,
            applyValue: setThickness,
        });
    }

    // each call adds a rule after the earlier ones, so the last one counts
    function setThickness(thickness) {
        globalCss.add(`
            .tofill.tostroke.thickable,
            .thickable.tostroke {
                stroke-width : ${thickness.toFixed()};
            }
        `);
    }

    // hidden sliders can't be dragged
    function updateToolsSliders() {
        sliders.forEach(slider => {
            slider.hideD8Dpoint = haz(rgtools, 'value') !== 'on';
        });
    }

    // Returns false, and does nothing, if value is beyond the limits.
    // The caller redraws the diagram.
    function setToolsSlider(slider, value) {
        if (value < slider.minValue || value > slider.maxValue) return false;
        slider.value = value;
        slider.applyValue(value);
        placeHandle(slider);
        drawSlider(slider);
        return true;
    }


    //==============================================
    // //\\ one slider
    //==============================================
    // Registers the slider as rg[name]. Positions are in the model's units,
    // but stay in place when the reader zooms the diagram.
    function createSlider({ name, caption, minValue, maxValue, value, applyValue }) {
        // the sliders that a page has of its own come first
        const row = sliders.length + (haz(stdMod, 'ownSlidersCount') || 0);
        const { start, end } = sliderRailEnds(row);
        const slider = toreg(name)({
            value,
            minValue,
            maxValue,
            applyValue,
            railStart: start,
            railLength: end[0] - start[0],
            unscalable: true,
            dragDecorColor: COLOR,
            spinnerClsId: 'tp-' + name, // inner-page.css hides it by this class
        })();
        sliders.push(slider);

        // rail
        const ends = [['sliderStart_', start], ['sliderEnd_', end]].map(([prefix, pos]) => {
            topos(prefix + name, pos);
            return ssF.drawsPoint(prefix + name, {
                fill: '#9999dd',
                tpclass: name,
                cssClass: 'tofill tostroke',
            });
        });
        const rail = ssF.drawsLine('slider-' + name, ends, {
            stroke: COLOR,
            'stroke-width': 3,
            tpclass: name,
            cssClass: 'tofill tostroke',
        });
        $$.wrap(rail.svgel).addClass('tp-' + name);

        // handle
        placeHandle(slider);
        ssF.drawsPoint(name, {
            cssClass: 'tostroke ' + name,
            stroke: COLOR,
            'stroke-width': 2,
            fill: 'white',
            r: 5,
            tpclass: name,
        });

        slider.text_svg = nssvg.printText({
            parent: stdMod.svgScene,
            text: caption,
            style: { 'font-size': sconf.GENERIC_SLIDERS_FONT_SIZE + 'px' },
            'stroke-width': 1,
            stroke: COLOR,
            fill: COLOR,
        });
        $$.wrap(slider.text_svg).addClass('tp-' + name);

        drawSlider(slider);
        makeDraggable(slider);
    }

    // calculates the handle's position from the value
    function placeHandle(slider) {
        const { value, minValue, maxValue, railStart, railLength } = slider;
        const fraction = (value - minValue) / (maxValue - minValue);
        slider.pos = [railStart[0] + fraction * railLength, railStart[1]];
    }

    function makeDraggable(slider) {
        const { minValue, maxValue, railStart, railLength } = slider;
        slider.processDownEvent = () => {
            slider.achieved.achieved = slider.pos[0];
        };
        slider.processMoveEvent = move => {
            sDomF.hideBookPicture();
            const x = slider.achieved.achieved + move[0];
            const value = minValue + (x - railStart[0]) / railLength * (maxValue - minValue);
            if (setToolsSlider(slider, value)) {
                stdMod.model8media_upcreate();
            }
        };
        sDomF.addDragger({ point: slider });
    }
    //==============================================
    // \\// one slider
    //==============================================


    //==============================================
    // //\\ shared with Prop 1's sliders
    //==============================================
    // The ends of a slider's rail, in the model's units before zooming.
    // Row 0 is right below the diagram.
    function sliderRailEnds(row) {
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

    // Moves the handle and its caption, slider.text_svg, to slider.pos.
    // slider.slCaption, if there is one, is the caption's new text.
    function drawSlider(slider) {
        slider.medpos = ssF.modelToUnzoomedMedia(slider.pos);
        const [x, y] = slider.medpos;
        slider.svgel.setAttributeNS(null, 'cx', x);
        slider.svgel.setAttributeNS(null, 'cy', y);

        const captionOffsetY = sconf.GENERIC_SLIDER_HEIGHT_Y *
            (haz(sconf, 'SLIDER_TEXT_POZ_Y_FACTOR') || 0.8);
        slider.text_svg.setAttributeNS(null, 'x', x - 8);
        slider.text_svg.setAttributeNS(null, 'y', y + captionOffsetY);
        if (has(slider, 'slCaption')) {
            slider.text_svg.textContent = slider.slCaption;
        }
    }
    //==============================================
    // \\// shared with Prop 1's sliders
    //==============================================
})();
