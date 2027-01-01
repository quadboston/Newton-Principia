// The sliders that a page has of its own, such as the time in Props 1 and 15.
// They are below the diagram, in the order in which the page creates them;
// the tools sliders go below them.
(function () {
    const {
        $$, haz, nssvg, globalCss,
        sconf, ssF, sDomF, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: { createPageSlider, updatePageSlider },
    });
    return;


    // Registers the slider as rg[name], and returns it. Its values go from 0,
    // at the left end of the rail, to slider.maxValue, which the page can
    // change; the current one is slider.value.
    //   topicId       gives the color, and is highlighted with the slider
    //   dragTo        called with the new value, which can be beyond the limits,
    //                 when the reader drags the handle
    // Positions are in the model's units, but stay in place when the reader
    // zooms the diagram.
    function createPageSlider({ name, topicId, maxValue, dragTo, handleRadius = 5 }) {
        const row = haz(stdMod, 'ownSlidersCount') || 0;
        stdMod.ownSlidersCount = row + 1;

        const color = sDomF.getFixedColor(topicId);
        const { start, end } = ssF.sliderRailEnds(row);
        const slider = toreg(name)({
            pos: [...start],
            pcolor: color,
            railStart: start,
            railLength: end[0] - start[0],
            unscalable: true,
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
            r: handleRadius,
            tpclass: topicId,
        });

        createCaption(slider, topicId, color);
        makeDraggable(slider, dragTo);
        return slider;
    }

    // places the handle at slider.value, and writes the caption
    function updatePageSlider(slider, caption) {
        const { railStart, railLength, value, maxValue } = slider;
        slider.pos = [railStart[0] + value / maxValue * railLength, railStart[1]];
        slider.slCaption = caption;
        ssF.drawSlider(slider);
    }


    function createCaption(slider, topicId, color) {
        slider.text_svg = nssvg.printText({
            parent: stdMod.svgScene,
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
    function makeDraggable(slider, dragTo) {
        slider.processDownEvent = () => {
            slider.achieved.achieved = slider.value;
        };
        // move: from the start of the drag, in the model's units
        slider.processMoveEvent = move => {
            sDomF.hideBookPicture();
            dragTo(slider.achieved.achieved +
                move[0] / slider.railLength * slider.maxValue);
        };
        sDomF.addDragger({ point: slider, arrows: {} });
    }
})();
