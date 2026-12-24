(function () {
    const {
        ns, haz, fapp, sconf, topics, topicColors_repo
    } = window.b$l.apptree({
        ssFExportList: {
            setsUpTopicLinks,
        },
    });
    return;


    function setsUpTopicLinks() {
        let styleStr = '';
        const linksOnPage = [];

        const allAnchors = fapp.fappRoot$().querySelectorAll('a');
        if (allAnchors) {
            const linkCss = { value: '' };

            ///at this point, anchors should be completely prepared
            ///with given design, we cannot index anchors before,
            ///because they are introduced as part of the text and
            ///we have to find them again by flag "tl-DDDD" in className,
            allAnchors.forEach(anchor => {
                const cls = anchor.className;
                const match = cls.match(/tl-(\S*)/);
                if (!match) return;
                const index = parseInt(match[1]);
                const link    = topics.topicLinks[index];
                buildsLinkCss({ link, linkCss, });
                highlightsTopicsOnHover(anchor, index);
                linksOnPage[index] = link;
            });
            //anchor colors
            styleStr += linkCss.value;
        }
        return { styleAnchors: styleStr, linksOnPage };
    }


    ///-----------------------------
    /// assigns color to anchor
    ///-----------------------------
    function buildsLinkCss({
        link,
        linkCss,
    }) {
        const index = link.index;
        const topicIds = Object.keys(link.topicIds);

        const notfocusOp_str = sconf.ANCHOR_TOPIC_OPACITY_NOT_IN_FOCUS.toFixed(3);
        const focusOp_str = sconf.ANCHOR_TOPIC__OPACITY_IN_FOCUS.toFixed(3)
        const fixedCol = haz(link, 'fixedColor');
        //selects the very first color-operand from anchor
        const topicStyle = topics.topicStyles[topicIds[0]];
        let rgba_high;
        if (fixedCol) {
            rgba_high = ns.arr2rgb_a(fixedCol[0], fixedCol[1], fixedCol[2], 1);
        } else if (topicIds.length === 0) {
            ////safety case: no topics exist in collection,
            ////setting default anchor color
            rgba_high = sconf.ANCHOR_DEFAULT_COLOR;
        } else {
            ////link which comprised of more than one topics,
            //.gets color of the first topic in link's topics collection
            rgba_high = topicStyle.rgba_high;
        }
        const forAnchor = (topicStyle && topicStyle.forAnchor) || rgba_high; //patch

        rgba_high = forAnchor.replace(/,[^,]+$/, ',' +
                        sconf.ANCHOR_OPACITY_HIGH + ')');

        //  apparently padding highlighted anchor does bloat MathJax font,
        //  so, padding is disabled
        const tplink_str = 'a.tl-'+index;

        const baseColor = adjustRGBA(rgba_high);

        linkCss.value += `
            ${tplink_str} {
               border-radius : 4px;
               color         : ${baseColor};
               opacity       : ${notfocusOp_str};
               font-weight   : normal;
            }
            ${tplink_str}:hover {
               opacity          : ${focusOp_str};
               background-color : rgb(${topicColors_repo.highlight});
               cursor           : default;
            }
            ${tplink_str}:hover span{
               font-weight      : bold;
               background-color : rgb(${topicColors_repo.highlight});
               cursor           : default;
            }
        `;
    }

    function adjustRGBA(rgbaString) {
        // Extract numbers from rgba(...) string
        const match = rgbaString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/);
        if (!match) throw new Error("Invalid RGBA format");

        let [, r, g, b, a] = match;
        r = parseInt(r);
        g = parseInt(g);
        b = parseInt(b);
        a = parseFloat(a);

        return `rgba(${r}, ${g}, ${b}, ${a})`;
    }

    function highlightsTopicsOnHover(anchor, coreName) {
        anchor.addEventListener('mouseover', ev => {
            fapp.fappRoot$.addClass('tp-' + coreName);
        });
        anchor.addEventListener('mouseleave', ev => {
            fapp.fappRoot$.removeClass('tp-' + coreName);
        });
    }
})();
