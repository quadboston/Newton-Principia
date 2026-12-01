(function(){

    const {
        ns, sn, cssp, nsmethods, $$, eachprop, gloCss, tprepo,
        nspaste, fapp, sconf, topics, lowrgid_2_glocss8anchorRack,
    } = window.b$l.atree({
        ssFList :
        {
            v2_tplinks_2_highlightCss,
            v2_topics_2_unhighCss,
        },
    });
    const graphCss = sn( 'graphCss', sconf );
    const diagramCss = sn( 'diagramCss', sconf );
    const ROOT = '.' + cssp + '-approot';
    return;


    ///*************************************************
    /// CSS decorations and opacity for mouse non-hover,
    /// creates and updates,
    ///*************************************************
    function v2_topics_2_unhighCss (){
        var totalCss = '';
        eachprop( lowrgid_2_glocss8anchorRack,
                  ( gcssRack, low_tpID ) => {
            var { fillOpacity, strokeOpacity, rgba_own } = gcssRack;
            var Rtp = ROOT + ' .tp-' + low_tpID;
            var tpOpacityLow_str = gcssRack.lowOpacity.toFixed(3);
            var ts = '';
            ts += `
${Rtp} {
    opacity: ${tpOpacityLow_str};
    fill-opacity: ${fillOpacity};
    stroke-opacity: ${strokeOpacity};
}

${Rtp}.tofill {
    fill: ${rgba_own};
}
${Rtp}.tostroke {
    stroke: ${rgba_own};
}

${Rtp}.tocolor {
    color : ${rgba_own};
}
${Rtp}.tobg {
    background-color : ${rgba_own};
}
            `;
            //todm move to shape html-element:
            //add on for svg <image>, Oct 23, 2021
            ts += `
${ROOT} svg image.tp-${low_tpID} {
    opacity : ${ sconf.SVG_IMAGE_TOPIC_NON_HOVERED_OPACITY };
}

${ROOT} svg .tp-${low_tpID}.hover-width {
    stroke-width:${ sconf.nonhover_width }px;
}
${ROOT} svg text.tp-${low_tpID}.hover-width {
    stroke-width:${ sconf.text_nonhover_width }px;
}

${ROOT} svg.graph-box-svg .tp-${low_tpID}.hover-width {
    stroke-width:${ graphCss.nonhover_width };
}
${ROOT} svg.graph-box-svg text.tp-${low_tpID}.hover-width,
${ROOT} svg.graph-box-svg tspan.tp-${low_tpID}.hover-width {
    stroke-width:${ graphCss.text_nonhover_width };
}

      `;
            gloCss.replace( ts, 'glocss-'+low_tpID );
        });
    }

    ///this thing runs in LANDING VI and apparently in
    ///tutor-platform's message
    function v2_tplinks_2_highlightCss( nextTplinks ){
        var highlightBg = ns.arr2rgb_rgba(
            tprepo['highlight-background']).rgb;
        nextTplinks.forEach( (anrack,tplink_ix) => {
            Object.keys( anrack.rgid2true ).forEach( low_tpID => {
                var Rix = ROOT + '.tp-' + tplink_ix;
                var gcssRack = topics.lowrgid_2_glocss8anchorRack[ low_tpID ];
                var ts = '';
                var { highOpacity, rgba_own} = gcssRack;
                var tpOpacityHigh_str = highOpacity.toFixed(3);

                ts += `
${Rix} .tp-${low_tpID} {
    opacity: ${tpOpacityHigh_str};
}
                     `;
                    //competes with tobold, do we need all of them?
                    ts += `
${Rix} .tp-${low_tpID}.tobold {
    font-weight : bold;
}
                    `;
                if( sconf.TOPIC_TXT_BG ){
                    ts += `
${Rix} td.tp-${low_tpID}.tobold,
${Rix} svg text.tp-${low_tpID}.tobold,
${Rix} svg tspan.tp-${low_tpID}.tobold,
${Rix} span.tp-${low_tpID}.tobold {
    background-color : ${highlightBg};
}
                    `;
                }
                    ///todm: very crude and wordy stroke width control
                    ts += `
${Rix} svg .tp-${low_tpID}.tostroke {
    stroke-width:${ sconf.default_tp_stroke_width }px;
}
                    `;

                    ts += `

${Rix} svg .tp-${low_tpID}.tostroke.hover-width {
    stroke-width:${ sconf.hover_width }px;
}

${Rix} svg text.tp-${low_tpID}.tostroke.hover-width {
    stroke-width:${ sconf.text_hover_width }px;
}

${Rix} svg.graph-box-svg .tp-${low_tpID}.tostroke.hover-width {
    stroke-width:${ graphCss.hover_width };
}
${Rix} svg.graph-box-svg text.tp-${low_tpID}.tostroke.hover-width,
${Rix} svg.graph-box-svg tspan.tp-${low_tpID}.tostroke.hover-width {
    stroke-width:${ graphCss.text_hover_width };
}
                    `;

                    //todm: can be done via tpOpacityLow = 0;
                    ts += `
${Rix} .tohidden.tp-${low_tpID} {
    visibility:visible;
}
                `;


                gloCss.update( ts, 'glocss-id-' + low_tpID + '-glocss-ix-'+tplink_ix );
            });
        });
    }
})();
