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
            cssClass: 'studystep--proof studystep--corollary',
            clusters: [
                [
                    'dtime data-monospace',
                    'Δs&nbsp;:',
                    _=>" " + ssD.Ds.toFixed(4)
                    //condition is too strong
                    //_=>(ssD.qix2orb[rg.P.qix].skipPoint ) ? '' :
                    // " " + (ssD.Dt*2).toFixed(4)
                ]
            ]
        },
        ///ulitimate force
        {
            cssClass: '',
            clusters: [
                [   'force data-monospace '+
                    'flcs--off-non-sagitta-dt',
                    'f<sub>ultimate</sub> = sign/(SY²PV)&nbsp;:',
                    _=>(ssD.qix2orb[rg.P.qix].skipPoint ) ? '' :
                    " "+rg.borbit.graphFW_lemma.fw.content.
                    xix2ycolumn[stdMod.P2gix()].y[0].toFixed(4)
                ]
            ]
        },
        ///row time-branches-sagitta-at-P
        {
            cssClass: 'studystep--proof '+
                    'subessay--corollary1 ',
            clusters: [
                [
                    'sagitta data-monospace '+
                    'flcs--off-non-sagitta-dt',
                    'F<sub>m</sub> = sagitta<sub>m</sub> = '+
                    'sign*(PQₘ)&nbsp;:',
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
                    'fQR data-monospace '+
                    'flcs--off-non-sagitta-dt',
                    'F<sub>QR</sub> = sign*QR/(QT*SP)²&nbsp;:',
                    _=>(ssD.qix2orb[rg.P.qix].skipPoint ) ? '' :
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