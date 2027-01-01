//Sets the look of the topic links in the text and what hovering over them does.
(function () {
    const {
        fapp, sconf, globalCss, topicLinks, topicStyles, topicColors_repo
    } = window.b$l.apptree({
        ssFExportList: {
            highlightsTopicsOnHover,
            addsTopicLinkCss,
        },
    });
    return;


    //While the mouse is over the anchor of link N, the app's root has the
    //class "tp-N", for which addsTopicHighlightCss has set the CSS.
    function highlightsTopicsOnHover() {
        const root$ = fapp.fappRoot$;
        const anchors = [...root$().querySelectorAll('a[class^="tl-"]')];
        const highlightClassOf = anchor => 'tp-' + parseInt(anchor.className.substring(3));
        anchors.forEach(anchor => {
            const highlightClass = highlightClassOf(anchor);
            anchor.addEventListener('mouseover', () => root$.addClass(highlightClass));
            anchor.addEventListener('mouseleave', () => root$.removeClass(highlightClass));
        });
        //After a click on a link to another page, the browser's Back button can
        //show this page as it was left, with the mouse no longer on the link.
        window.addEventListener('pagehide', () => {
            root$().classList.remove(...anchors.map(highlightClassOf));
        });
    }


    function addsTopicLinkCss() {
        const css = topicLinks.map(link => `
            a.tl-${link.index} {
               border-radius : 4px;
               color         : ${linkColor(link)};
               opacity       : ${sconf.ANCHOR_TOPIC_OPACITY_NOT_IN_FOCUS};
               font-weight   : normal;
            }
            a.tl-${link.index}:hover {
               opacity          : ${sconf.ANCHOR_TOPIC__OPACITY_IN_FOCUS};
               background-color : rgb(${topicColors_repo.highlight});
               cursor           : default;
            }
            a.tl-${link.index}:hover span {
               font-weight      : bold;
               background-color : rgb(${topicColors_repo.highlight});
               cursor           : default;
            }
        `);
        globalCss.add(css.join(''), 'style8afrag8media8anchors-anchors');
    }

    //A link takes the color of its first topic. If that topic has only a
    //generated color, the link's own *anch-color* comes first.
    function linkColor(link) {
        const topicStyle = topicStyles[link.topicIds[0]];
        if (!topicStyle) return link.color || sconf.ANCHOR_DEFAULT_COLOR;
        return topicStyle.fixedColor ? topicStyle.linkColor : link.color || topicStyle.linkColor;
    }
})();
