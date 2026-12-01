//todo corollary 1 data broke, do not change,
//legend config. file, see README-sconf-legend.js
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
                    '"&nbsp;"+(ssD.Dt*2).toFixed(4)'
                ]
            ]
        },
        ///ulitimate force
        {
            cssClass: '',
            clusters: [
                [   'force data-monospace',
                    'f<sub>ultimate</sub> = sign/(SY²PV)&nbsp;:',
                    '"&nbsp;"+rg.borbit.graphFW_lemma.fw.content.'+
                        'pix2values[stdMod.P2gix()].y[0].toFixed(4)'
                ]
            ]
        },
        ///row Sagitta_at_P
        {
            cssClass: 'studystep--proof '+
                    'subessay--corollary1 '+
                    'flcs--off-non-solvable_orbit '+
                    'flcs--off-non-sagittable-p',

            clusters: [
                [
                    'sagitta data-monospace',
                    'f<sub>Δt</sub> = sagitta = sign*(PQₛ)&nbsp;:',
                    '"&nbsp;"+rg.borbit.graphFW_lemma.fw.content.'+
                    'pix2values[stdMod.P2gix()].y[3].toFixed(4)',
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
                    '"&nbsp;"+rg.borbit.graphFW_lemma.fw.content.'+
                    'pix2values[stdMod.P2gix()].y[1].toFixed(4)'
                ]
            ]
        },
        ]
    };
    //--------------------------
    // \\// data source scenario
    //--------------------------
    mlegend.conf2table({
        tableCaption: 'Forces per their own maximum value.',
        noTableTitle: false,
        studystep: 'proof',
        legendConf,
        spawnsClusterConf,
        updatesDataForCell,
        createsIdleFirstRow_forFormat,
    });
    return;

    function spawnsClusterConf({ rowIx, clusterIx, }){
        return mlegend.spawnsClusterConf_tpl({
            rowIx,
            clusterIx,
            legendConf,
            alignCaptionToRight : true,
        })
    }

    function updatesDataForCell({ rowIx, clusterIx, }){
        //todom patch
        if( ssD.qix2orb[ rg.P.qix ].skipPoint ){
            return {htmlbody:'', clusterCellIx : 1};
        }
        return mlegend.updatesCluster_tpl({
            rowIx,
            clusterIx,
            legendConf,
            noEqualSignInNumber : true,
        })
    }

    ///=====================================================
    /// idle first row to format table for fixed-layout
    ///=====================================================
    function createsIdleFirstRow_forFormat( tb ){
        $$.$(tb).css( 'table-layout', 'fixed' );
        const row = $$.c('tr')
            //vital ... removes global css which corrupts table
            //aka .addClass( 'proof row1 tostroke' )
            .addClass('tostroke')

            .css( 'visibility', 'hidden' ) //todm ... tmp fix
            .to(tb)
            ();
        //todm not surely width ratios will be as these
        $$.c('td').html(
            'Estimated-force-s--at-P-(per-smax)xxxxxxxxxxx'+
            'xxxxxxbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffffffff'+
            'fttttttttthhhhhhhhh')
            .to(row)
            .css( 'border', 'none' )
            .css( 'font-size', '4px' );
            ;
        $$.c('td').html( '-0.3' )
            .to(row)
            .css( 'border', 'none' )
            .css( 'font-size', '4px' );
            ;
    }
}
})();