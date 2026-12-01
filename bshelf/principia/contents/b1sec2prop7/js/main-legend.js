//legend config. file, see README-sconf-legend.js
(function(){
const {
    $$, eachprop, rg, sconf, ssF, stdMod, mlegend,
} = window.b$l.atree({ stdModList: {
    creates_mlegend,
}});

function creates_mlegend(){
    dojob( 'proof' );
    rg.mainlegend.corollary = rg.mainlegend.proof;
}

function dojob( studystep ){
    var legendConf = {
        table: {
            cssClass: 'studystep--proof studystep--corollary',
        },
        rows: [
        {
            cssClass: '',
            clusters: [
                [
                    'dtime data-monospace',
                    'Δt&nbsp;:',
                    '"&nbsp;"+(rg.tForSagitta.val*2).toFixed(4)',
                ]
            ]
        },
        {
            cssClass: '',
            clusters: [
                [
                    '_s_p',
                    'SP&nbsp;:',
                    '"&nbsp;"+rg.SP.vector.abs.toFixed(4)',
                ],
            ]
        },
        {
            cssClass: '',
            clusters: [
                [
                    '_r_l',
                    'RL&nbsp;:',
                    '"&nbsp;"+rg.RL.vector.abs.toFixed(4)',
                ]
            ],
        },
        {
            cssClass: '',
            clusters: [
                [
                    '_p_v',
                    'PV&nbsp;:',
                    '"&nbsp;"+rg.PV.vector.abs.toFixed(4)',
                ]
            ],
        },
        {
            cssClass: '',
            clusters: [
                [
                    'estimated_force data-monospace',
                    'Estimated_force_at_P&nbsp;:',
                    '"&nbsp;"+stdMod.graphFW_lemma.fw.content'+
                        '.pix2values[stdMod.P2gix()].y[4].toFixed(4)'
                ]
            ],
        },
        {
            cssClass: '',
            clusters: [
                [
                    'force data-monospace',
                    'Actual_force_at_P&nbsp;:',
                    '"&nbsp;"+stdMod.graphFW_lemma.fw.content'+
                        '.pix2values[stdMod.P2gix()].y[0].toFixed(4)'
                ]
            ],
        },
        ]
    };

    mlegend.conf2table({
        tableCaption: 'Forces per their own maximum value.',
        noTableTitle: false,
        studystep,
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
    function createsIdleFirstRow_forFormat( tb, studystep ){
        $$.$(tb).css( 'table-layout', 'fixed' );
        const row = $$.c('tr')
            //vital ... removes global css which corrupts table
            //aka .addClass( 'proof row1 tostroke' )
            .addClass( studystep +' tostroke')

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