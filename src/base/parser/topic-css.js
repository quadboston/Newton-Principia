//Adds the CSS that colors each topic's shapes in the diagram and highlights
//them. A shape of a topic has the class "tp-<topic id>".
(function () {
    const {
        cssp, eachprop, globalCss, sconf, topicStyles, topicLinks, topicColors_repo
    } = window.b$l.apptree({
        ssFExportList: {
            addsTopicCss,
            addsTopicHighlightCss,
        },
    });
    const ROOT = `.${cssp}-approot`;
    return;


    //the look of topics while no link to them is hovered over
    function addsTopicCss() {
        eachprop(topicStyles, (style, topicId) => {
            const shape = `.tp-${topicId}`;
            //only topics with a fixed color have these two
            const partOpacities = 'fillOpacity' in style ? `
                    fill-opacity: ${style.fillOpacity};
                    stroke-opacity: ${style.strokeOpacity};` : '';
            globalCss.replace(`
                ${ROOT} ${shape} {
                    opacity: ${style.lowOpacity};${partOpacities}
                }
                ${ROOT} ${shape}.tofill {
                    fill: ${style.ownColor};
                }
                ${ROOT} ${shape}.tostroke {
                    stroke: ${style.ownColor};
                }
                ${ROOT} ${shape}.tocolor {
                    color: ${style.ownColor};
                }
                ${ROOT} ${shape}.tobg {
                    background-color: ${style.ownColor};
                }
                ${ROOT} svg image${shape} {
                    opacity: ${sconf.SVG_IMAGE_TOPIC_NON_HOVERED_OPACITY};
                }
                ${ROOT} svg ${shape}.hover-width {
                    stroke-width: ${sconf.nonhover_width}px;
                }`,
                'glocss-' + topicId,
            );
        });
    }


    //the look of a link's topics while the link is hovered over, which is
    //when the app's root has the class "tp-<link index>"
    function addsTopicHighlightCss() {
        topicLinks.forEach(link => link.topicIds.forEach(topicId => {
            const root = `${ROOT}.tp-${link.index}`;
            const shape = `.tp-${topicId}`;
            globalCss.update(`
                ${root} ${shape} {
                    opacity: ${topicStyles[topicId].highOpacity};
                }
                ${root} ${shape}.tobold,
                ${root} svg text${shape},
                ${root} svg tspan${shape},
                ${root} span${shape} {
                    background-color: rgb(${topicColors_repo.highlight});
                }
                ${root} svg ${shape}.tostroke {
                    stroke-width: ${sconf.default_tp_stroke_width}px;
                }
                ${root} svg ${shape}.tostroke.hover-width {
                    stroke-width: ${sconf.hover_width}px;
                }
                ${root} .tohidden${shape} {
                    visibility: visible;
                }`,
                `glocss-id-${topicId}-glocss-ix-${link.index}`,
            );
        }));
    }
})();
