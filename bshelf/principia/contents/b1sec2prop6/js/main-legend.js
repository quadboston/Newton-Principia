//legend config. file, see README-sconf-legend.js
(function(){
const { sn, $$, sconf, ssF, ssD, sData,
        rg, stdMod, toreg, amode, mlegend,
        /*
         //todom comment all below:
         atree -> glotree
         prefixes
         glo, gs generic shape, rg registry,
         blesson - lesson
         bshelf - book shelf
         lstep - lesson step
         essay - minimal/atomic lesson fragment, practice, quiz,
        */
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
            cssClass: 'studystep--proof subessay--corollary1',
            clusters: [
                [
                    'dtime data-monospace',
                    'arc PQ time = Δt :',
                    _=>" " + (ssD.Dt*2).toFixed(4)
                ]
            ]
        },
        ///delta s
        {
            cssClass: 'studystep--corollary',
            clusters: [
                [
                    'path data-monospace',
                    'arc PQ length = Δs :',
                    _=>" " + (ssD.Ds).toFixed(4)
                ]
            ]
        },
        ///ulitimate force
        {
            cssClass: '',
            clusters: [
                [   'force data-monospace',
                    'f<sub>ult</sub> = sign/(SY²PV)&nbsp;:',
                    _=>(rg.P.skipPoint ) ? '' :
                        " "+rg.borbit.graphFW_lemma.fw.content.
                        xix2ycolumn[stdMod.P2gix()].y[0].toFixed(4)
                ]
            ]
        },
        ///row time-branches-sagitta-at-P
        {
            cssClass: 'studystep--off-proof '+
                      'subessay--corollary1',
            clusters: [
                [
                    'sagitta data-monospace '+
                    'flcs--off-non-sagitta-dt',
                    'f<sub>Δt</sub> = sagitta<sub>Δt</sub>/(Δt)² = '+
                    'sign*(PQ<sub>Δt</sub>)/(Δt)²',
                    _=>(ssD.qix2orb[rg.P.qix].sagitta === null) ? '' :
                    ' '+rg.borbit.graphFW_lemma.fw.content.
                    xix2ycolumn[stdMod.P2gix()].y[3].toFixed(4),
                ]
            ]
        },
        ///row time-branches-sagitta-at-P
        {
            cssClass: 'studystep--proof',
            clusters: [
                [
                    'sagitta data-monospace '+
                    'flcs--off-non-sagitta-dt',
                    'f<sub>Δt</sub> = sagitta<sub>Δt</sub> = '+
                    'sign*(PQ<sub>Δt</sub>)',
                    _=>(ssD.qix2orb[rg.P.qix].sagitta === null) ? '' :
                    ' '+rg.borbit.graphFW_lemma.fw.content.
                    xix2ycolumn[stdMod.P2gix()].y[3].toFixed(4),
                ]
            ]
        },        ///row fQR
        {
            cssClass: 'subessay--corollary1 '+
                'subessay--corollary3 subessay--corollary5',
            clusters: [
                [
                    'fQR data-monospace '+
                    'flcs--off-non-sagitta-ds',
                    'f<sub>Δs</sub> = sign*QR/(QT*SP)²&nbsp;:',
                    _=>(ssD.qix2orb[rg.P.qix].fQR === null ) ? '' :
                    ' '+rg.borbit.graphFW_lemma.fw.content.
                    xix2ycolumn[stdMod.P2gix()].y[1].toFixed(4)
                ]
            ]
        },
        ]
    };
    mlegend.conf2table({
        tableCaption: 'Forces per their own maximum value.',
        noTableTitle: false,
        legendConf,
    });
}
})();