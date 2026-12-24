(function () {
    const {
        ns, nsmethods, haz, eachprop,
        fconf, sconf, rg, sDomF, topicColors_repo, topicStyles,
    } = window.b$l.apptree({
        ssFExportList: {
            setsTopicStyles,
        },
    });
    sDomF.toCssIdentifier = nsmethods.toCssIdentifier;
    sDomF.getFixedColor = getFixedColor;
    return;


    ///assigns colors to topics,
    ///     assigns either zebra-colors or "fixedColor"s,
    ///     sets topicStyle props including low8high signature which is =
    ///     { rgb, rgba_low, rgba_high, lowOpacity, highOpacity }
    function setsTopicStyles() {
        eachprop(topicStyles,
                  (topicStyle, topicId, tcount, allTopicsCount) => {
            const fc = haz(topicStyle, 'fixedColor');
            let lh;
            if (fc) {
                setsFixedColorStyle(topicStyle);
                return;
            } else {
                ////***********************************************
                ////generates pseudo-random zebra colors
                //// todm: don in colors.js ... do replace this ...
                ////***********************************************
                ////with TP_OPACITY_LOW
                // TODO: only used for Prop 7? why?
                const rem = tcount%2;
                const zebra = rem ? (tcount-rem)/2 :
                            tcount/2 + Math.floor(allTopicsCount / 2);
                const hue = 359 / allTopicsCount * zebra;

                lh = ns.hslo_2_rgba_low8high(
                    hue,
                    sconf.DEFAULT_TP_SATUR,
                    sconf.default_tp_lightness,
                    sconf.TP_OPACITY_LOW,
                    sconf.TP_OPACITY_HIGH,
                );
            }
            //lh==={ rgba_low, rgba_high, lowOpacity, highOpacity }
            Object.assign(topicStyle, lh);
            topicStyle.ownColor = topicStyle.rgba_low;
        });
    }

    function setsFixedColorStyle(topicStyle) {
        const colorArray = haz(topicStyle, 'fixedColor');
        const { rgb, rgba } = ns.arr2rgb_rgba(colorArray);
        const ownHighOp = colorArray[4];
        const ownFlag = !!(ownHighOp || ownHighOp === 0);
        topicStyle.forAnchor = rgba; //patch
        if (ownFlag) {
            ////low and high opacity do exist,
            ////moves them in global css,
            ////(and removes them from own color)
            topicStyle.highOpacity = ownHighOp;
            topicStyle.lowOpacity = colorArray[3];
            topicStyle.ownColor = rgb;
        } else {
            ////high opacity does not exist,
            ////preserves own color and takes
            ////opacities from global setting
            if (fconf.sappId === 'b1sec2prop1' ||
                fconf.sappId === 'b1sec2prop2'
            ) {
                topicStyle.highOpacity = sconf.TP_OPACITY_HIGH;
                topicStyle.lowOpacity = sconf.TP_OPACITY_LOW;
            } else {
                if (hasHigherOpacity(topicStyle)) {
                    topicStyle.highOpacity = sconf.AREA_HIGHLIGHT_OPACITY;
                    topicStyle.lowOpacity = sconf.AREA_DEFAULT_OPACITY;
                } else {
                    topicStyle.highOpacity = topicStyle.lowOpacity = 1;
                }
            }
            topicStyle.ownColor = rgba;
        };

        const rgX = haz(rg, topicStyle.camelId);
        topicStyle.strokeOpacity = 1;
        topicStyle.fillOpacity = 1;

        const classmark = haz(rgX, 'classmark');
        if (classmark) {
            //legacy rubbish, rid
            const tofill = !!classmark.match(/(\s+|^)tofill(\s+|$)/);
            const tostroke = !!classmark.match(/(\s+|^)tostroke(\s+|$)/);

            if (tofill && !tostroke) {
                topicStyle.strokeOpacity = 0;
            }
            if (!tofill && tostroke) {
                topicStyle.fillOpacity = 0;
            }
        }
    }

    // kludge
    function hasHigherOpacity(topicStyle) {
        return typeof topicStyle['fixedColor'][3] === 'number';
    }


    /**
     * Gets a fixed color as an rgba string. Topic names are looked up in the
     * fixed color palette. Arrays are converted to rgba format.
     *
     * @param {string | number[]} topicOrArray - Topic name (e.g., 'given',
     * 		'proof') or rgba array [r, g, b, a]. Returns black if falsy.
     * @param {boolean} [makeOpacity1] - If true, sets opacity to 1
     * @returns {string} rgba color string like 'rgba(44,150,120,1)'
     */
    function getFixedColor(topicOrArray, makeOpacity1) {
        let colorArray, rgba;
        if (typeof topicOrArray === 'string') {
            const cleared = nsmethods.toCssIdentifier(topicOrArray);
            colorArray = haz(topicColors_repo, cleared);
        } else {
            colorArray = topicOrArray;
        }
        ///returns "rgba(0,0,0,1)" if color is falsy
        if (colorArray && makeOpacity1) {
            rgba = ns.arr2rgba(
                [colorArray[0], colorArray[1], colorArray[2], 1]
            );
        } else {
            rgba = ns.arr2rgba(colorArray);
        }
        return rgba;
    }
})();
