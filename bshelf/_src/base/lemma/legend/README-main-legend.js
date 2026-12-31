/*
 This file is lemma's main-legend config file
 template sample roughly at December 2026.
 More detaisl are in function conf2table().

    table logical structure:
        logical rows built up on clusters,
        clusters are logical cells,
        cluster is a set of visual cells,
        visual cells which go to visual-row

    cluster creates three td cells:
        caption, equality symbol, cell content.
    cluster format is: cssClasses,caption,value
        caption goes to the first cell,
        value to the third.
        value is scripted as JavaScript code or string
            containing JS code,
            value is evaluated each time when
            diagram or model changes,
*/
(function(){
const { sn, $$, sconf, ssF, ssD, sData,
        rg, stdMod, toreg, amode, mlegend,
      } = window.b$l.atree({ stdModList: {
        creates_mlegend,
      }});
return;


function creates_mlegend(){
    const legendConf = {
        table: {
            cssClass: 'studystep--proof studystep--corollary',
        },
        rows: [
        ///delta t
        {
            cssClass: 'studystep--proof',
            clusters: [
                [
                    'dtime data-monospace',
                    'Δt&nbsp;:',
                    _=>(ssD.qix2orb[rg.P.qix].skipPoint ) ? '' :
                    " " + (ssD.Dt*2).toFixed(4)
                ]
            ]
        },
        ///ulitimate force
        {
            cssClass: '',
            clusters: [
                [   'force data-monospace',
                    'f<sub>ultimate</sub> = sign/(SY²PV)&nbsp;:',
                    _=>(ssD.qix2orb[rg.P.qix].skipPoint ) ? '' :
                    " "+rg.borbit.graphFW_lemma.fw.content.
                    xix2ycolumn[stdMod.P2gix()].y[0].toFixed(4)
                ]
            ]
        },
        ///row Sagitta_at_P
        {
            cssClass: 'studystep--proof '+
                    'subessay--corollary1 '+
                    'flcs--off-non-solvable_orbit '+
                    'flcs--off-non-sagitta-dt',

            clusters: [
                [
                    'sagitta data-monospace',
                    'f<sub>Δt</sub> = sagitta = sign*(PQₛ)&nbsp;:',
                    _=>(ssD.qix2orb[rg.P.qix].skipPoint ) ? '' :
                    ' '+rg.borbit.graphFW_lemma.fw.content.
                    xix2ycolumn[stdMod.P2gix()].y[3].toFixed(4),
                ]
            ]
        },
        ///row fQR
        {
            cssClass: 'subessay--corollary1 '+
                'subessay--corollary3 subessay--corollary5',
            clusters: [
                [
                    'fQR data-monospace',
                    'f<sub>Δs</sub> = sign*QR/(QT*SP)²&nbsp;:',
                    _=>(ssD.qix2orb[rg.P.qix].skipPoint ) ? '' :
                    ' '+rg.borbit.graphFW_lemma.fw.content.
                    xix2ycolumn[stdMod.P2gix()].y[1].toFixed(4)
                ]
            ]
        },
        ],
        overrides_global_css: `
           .flcs--solvable_orbit td.tp-f_q_r {
               display: table-cell;
           }
           .flcs--solvable_orbit td.tp-f_q_r {
               display: table-cell;
           }
        `
    };
    //--------------------------
    // \\// data source scenario
    //--------------------------
    mlegend.conf2table({
        tableCaption: 'Forces per their own maximum value.',
        noTableTitle: false,

        //binds table to specific studystep, optional,
        //when omitted, binds table to virtual name
        studystep: 'proof',

        legendConf,
        alignCaptionToRight: true,
    });
}
})();