(function () {
    const {
        cssp, eachprop, globalCss, sconf, topics, topicColors_repo
    } = window.b$l.apptree({
        ssFExportList: {
            addsTopicHighlightCss,
            addsTopicCss,
        },
    });
    const ROOT = '.' + cssp + '-approot';
    return;


    ///*************************************************
    /// CSS decorations and opacity for mouse non-hover,
    /// creates and updates,
    //
    //"hover-width" decreases gigantic bold
    ///*************************************************
    function addsTopicCss() {
        eachprop(topics.topicStyles, (topicStyle, topicId) => {
            const { fillOpacity, strokeOpacity, ownColor } = topicStyle;
            const Rtp = ROOT + ' .tp-' + topicId;
            const lowOpacity = topicStyle.lowOpacity.toFixed(3);
            let ts = '';
            ts += `
${Rtp} {
    opacity: ${lowOpacity};
    fill-opacity: ${fillOpacity};

    /* this sets stroke-opacity: 1, but has no effect on L2,3,4 rects because
       the opacity value of the whole object is to that specified in color-sets.js */
    stroke-opacity: ${strokeOpacity}; 
}

${Rtp}.tofill {
    fill: ${ownColor};
}
${Rtp}.tostroke {
    stroke: ${ownColor};
}

${Rtp}.tocolor {
    color : ${ownColor};
}
${Rtp}.tobg {
    background-color : ${ownColor};
}
            `;
            //todm move to shape html-element:
            //add on for svg <image>, Oct 23, 2021
            ts += `
${ROOT} svg image.tp-${topicId} {
    opacity : ${sconf.SVG_IMAGE_TOPIC_NON_HOVERED_OPACITY};
}
${ROOT} svg .tp-${topicId}.hover-width {
    stroke-width:${sconf.nonhover_width}px;
}
            `;
            globalCss.replace(ts, 'glocss-'+topicId);
        });
    }


    ///this thing runs in LANDING VI
    function addsTopicHighlightCss(linksOnPage) {
        linksOnPage.forEach((link, index) => {
            Object.keys(link.topicIds).forEach(topicId => {
                const Rtp = ROOT + ' .tp-' + topicId;
                const Rix = ROOT + '.tp-' + index;
                const topicStyle = topics.topicStyles[topicId];
                let ts = '';
                const { highOpacity, ownColor } = topicStyle;
                const highOpacity_str = highOpacity.toFixed(3);
                ts += `
${Rix} .tp-${topicId} {
    opacity: ${highOpacity_str};
}
                     `;
                    //competes with tobold, do we need all of them?
                    ts += `
${Rix} .tp-${topicId}.tobold,

${Rix} svg text.tp-${topicId},
${Rix} svg tspan.tp-${topicId},
${Rix} span.tp-${topicId} {
    background-color : rgb(${topicColors_repo.highlight}); /* highlight instead of bold */
}
                    `;
                        ///todm: very crude and wordy stroke width control
                     ts += `
${Rix} svg .tp-${topicId}.tostroke {
    stroke-width:${sconf.default_tp_stroke_width}px;
}
                    `;

ts += `

${Rix} svg .tp-${topicId}.tostroke.hover-width {
    stroke-width:${sconf.hover_width}px;
}
                    `;
                    //todm: can be done via tpOpacityLow = 0;
                    ts += `
${Rix} .tohidden.tp-${topicId} {
    visibility:visible;
}
                `;
                globalCss.update(ts,
                    'glocss-id-' + topicId + '-glocss-ix-'+index);
            });
        });
    }
})();
