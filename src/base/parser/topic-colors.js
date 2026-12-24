(function () {
    const {
        ns, nsmethods, haz, eachprop,
        fconf, sconf, rg, sDomF, topicColors_repo, lowtpid_2_glocss8anchorRack,
    } = window.b$l.apptree({
        ssFExportList: {
            lowtpid__2__glocss8anchorRack,
        },
    });
    sDomF.toCssIdentifier = nsmethods.toCssIdentifier;
    sDomF.getFixedColor = getFixedColor;
    return;


    ///assigns colors to topics,
    ///     assigns either zebra-colors or "tpcolarr"s,
    ///     sets gcssRack props including low8high signature which is =
    ///     { rgb, rgba_low, rgba_high, lowOpacity, highOpacity }
    function lowtpid__2__glocss8anchorRack() {
        eachprop(lowtpid_2_glocss8anchorRack,
                  (gcssRack, low_tpID, tcount, allTopicsCount) => {
            var fc = haz(gcssRack, 'tpcolarr');
            if (fc) {
                colArray_2_flags(gcssRack);
                return;
            } else {
                ////***********************************************
                ////generates pseudo-random zebra colors
                //// todm: don in colors.js ... do replace this ...
                ////***********************************************
                ////with TP_OPACITY_LOW
                // TODO: only used for Prop 7? why?
                var rem = tcount%2;
                var zebra = rem ? (tcount-rem)/2 :
                            tcount/2 + Math.floor(allTopicsCount / 2);
                var hue = 359 / allTopicsCount * zebra;

                var lh = ns.hslo_2_rgba_low8high(
                    hue,
                    sconf.DEFAULT_TP_SATUR,
                    sconf.default_tp_lightness,
                    sconf.TP_OPACITY_LOW,
                    sconf.TP_OPACITY_HIGH,
                );
            }
            //lh==={ rgba_low, rgba_high, lowOpacity, highOpacity }
            Object.assign(gcssRack, lh);
            gcssRack.rgba_own = gcssRack.rgba_low;
        });
    }

    function colArray_2_flags(gcssRack) {
        var colorArray = haz(gcssRack, 'tpcolarr');
        var { rgb, rgba } = ns.arr2rgb_rgba(colorArray);
        var ownHighOp = colorArray[4];
        var ownFlag = !!(ownHighOp || ownHighOp === 0);
        gcssRack.forAnchor = rgba; //patch
        if (ownFlag) {
            ////low and high opacity do exist,
            ////moves them in global css,
            ////(and removes them from own color)
            gcssRack.highOpacity = ownHighOp;
            gcssRack.lowOpacity = colorArray[3];
            gcssRack.rgba_own = rgb;
        } else {
            ////high opacity does not exist,
            ////preserves own color and takes
            ////opacities from global setting
            if (fconf.sappId === 'b1sec2prop1' ||
                fconf.sappId === 'b1sec2prop2'
            ) {
                gcssRack.highOpacity = sconf.TP_OPACITY_HIGH;
                gcssRack.lowOpacity = sconf.TP_OPACITY_LOW;
            } else {
                if (hasHigherOpacity(gcssRack)) {
                    gcssRack.highOpacity = sconf.AREA_HIGHLIGHT_OPACITY;
                    gcssRack.lowOpacity = sconf.AREA_DEFAULT_OPACITY;
                } else {
                    gcssRack.highOpacity = gcssRack.lowOpacity = 1;
                }
            }
            gcssRack.rgba_own = rgba;
        };

        var rgX = haz(rg, gcssRack.camelId);
        gcssRack.strokeOpacity = 1;
        gcssRack.fillOpacity = 1;

        var classmark = haz(rgX, 'classmark');
        if (classmark) {
            //legacy rubbish, rid
            let tofill = !!classmark.match(/(\s+|^)tofill(\s+|$)/);
            let tostroke = !!classmark.match(/(\s+|^)tostroke(\s+|$)/);

            if (tofill && !tostroke) {
                gcssRack.strokeOpacity = 0;
            }
            if (!tofill && tostroke) {
                gcssRack.fillOpacity = 0;
            }
        }
    }

    // kludge
    function hasHigherOpacity(gcssRack) {
        return typeof gcssRack['tpcolarr'][3] === 'number';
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
        if (typeof topicOrArray === 'string') {
            var cleared = nsmethods.toCssIdentifier(topicOrArray);
            var colorArray = haz(topicColors_repo, cleared);
        } else {
            var colorArray = topicOrArray;
        }
        ///returns "rgba(0,0,0,1)" if color is falsy
        if (colorArray && makeOpacity1) {
            var rgba = ns.arr2rgba(
                [colorArray[0], colorArray[1], colorArray[2], 1]
            );
        } else {
            var rgba = ns.arr2rgba(colorArray);
        }
        return rgba;
    }
})();
