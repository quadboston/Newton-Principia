//Sets the colors and opacities of topics. A topic's color is either fixed, set
//in sconf or in a content header's "fixed-colors", or generated.
(function () {
    const {
        ns, nsmethods, haz, eachprop,
        fconf, sconf, rg, sDomF,
        topicColors_repo, topicColors_repo_camel2col, topicStyles,
    } = window.b$l.apptree({
        ssFExportList: {
            createsFixedColorTopics,
            setsTopicStyles,
        },
    });
    sDomF.toCssIdentifier = nsmethods.toCssIdentifier;
    sDomF.getFixedColor = getFixedColor;
    return;


    function createsFixedColorTopics() {
        eachprop(topicColors_repo_camel2col, (fixedColor, camelId) => {
            topicStyles[nsmethods.toCssIdentifier(camelId)] = { fixedColor, camelId };
        });
    }

    //Gives each topic's style:
    //     ownColor                    color of its shapes
    //     lowOpacity, highOpacity     of its shapes, normally and highlighted
    //     linkColor                   color of the links to it
    //     fillOpacity, strokeOpacity  with fixed colors only: 0 for the part of
    //                                 the shape that isn't painted
    function setsTopicStyles() {
        eachprop(topicStyles, (style, topicId, index, topicsCount) => {
            if (style.fixedColor) {
                setsFixedColorStyle(style);
            } else {
                setsGeneratedColorStyle(style, index, topicsCount);
            }
        });
    }

    //Spreads the hues over the color wheel. Topics next to each other in the
    //list get hues from opposite halves, so they are easy to tell apart.
    function setsGeneratedColorStyle(style, index, topicsCount) {
        const half = Math.floor(index / 2);
        const position = index % 2 ? half : half + Math.floor(topicsCount / 2);
        const { rgb, rgba_low } = ns.hslo_2_rgba_low8high(
            359 / topicsCount * position,
            sconf.DEFAULT_TP_SATUR,
            sconf.default_tp_lightness,
            sconf.TP_OPACITY_LOW,
            sconf.TP_OPACITY_HIGH,
        );
        style.ownColor = rgba_low;
        style.linkColor = rgb;
        style.lowOpacity = sconf.TP_OPACITY_LOW;
        style.highOpacity = sconf.TP_OPACITY_HIGH;
    }

    //A fixed color is [red, green, blue, opacity, highlighted opacity], where
    //the opacities are optional.
    function setsFixedColorStyle(style) {
        const [, , , opacity, highOpacity] = style.fixedColor;
        const { rgb, rgba } = ns.arr2rgb_rgba(style.fixedColor);
        style.linkColor = rgb;
        style.ownColor = rgba;
        if (typeof highOpacity === 'number') {
            style.ownColor = rgb;
            style.lowOpacity = opacity;
            style.highOpacity = highOpacity;
        } else if (fconf.sappId === 'b1sec2prop1' || fconf.sappId === 'b1sec2prop2') {
            style.lowOpacity = sconf.TP_OPACITY_LOW;
            style.highOpacity = sconf.TP_OPACITY_HIGH;
        } else if (typeof opacity === 'number') {
            style.lowOpacity = sconf.AREA_DEFAULT_OPACITY;
            style.highOpacity = sconf.AREA_HIGHLIGHT_OPACITY;
        } else {
            style.lowOpacity = style.highOpacity = 1;
        }

        const classes = (haz(haz(rg, style.camelId), 'classmark') || '').split(/\s+/);
        const isFilled = classes.includes('tofill');
        const isStroked = classes.includes('tostroke');
        style.fillOpacity = isStroked && !isFilled ? 0 : 1;
        style.strokeOpacity = isFilled && !isStroked ? 0 : 1;
    }


    /**
     * Gets a fixed color as an rgba string. Topic names are looked up in the
     * fixed color palette. Arrays are converted to rgba format.
     *
     * @param {string | number[]} topicOrArray - Topic name (e.g., 'given',
     *      'proof') or rgba array [r, g, b, a]. Returns black if falsy.
     * @param {boolean} [makeOpacity1] - If true, sets opacity to 1
     * @returns {string} rgba color string like 'rgba(44,150,120,1)'
     */
    function getFixedColor(topicOrArray, makeOpacity1) {
        const color = typeof topicOrArray === 'string' ?
            haz(topicColors_repo, nsmethods.toCssIdentifier(topicOrArray)) :
            topicOrArray;
        return ns.colorToRgba(color && makeOpacity1 ? [...color.slice(0, 3), 1] : color);
    }
})();
