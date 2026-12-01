/*
    table logical structure:
        logical rows built up on clusters,
        clusters are logical cells,
        cluster is a set of visual cells,
        visual cells which go to visual-row
*/
(function(){
const { ns, sn, $$, sconf, sDomF, ssF, ssD, sData,
        rg, stdMod, toreg, amode, mlegend,
      } = window.b$l.atree({ stdModList: {
        creates_mlegend,
      }});
return;


function creates_mlegend(){
    const legendConf = {
        table: { //opt
            cssClass: 'studystep--proof studystep--corollary',
        },
        rows: [
        ///delta t
        {
            cssClass: 'studystep--proof', //opt
            clusters: [
                [
                    'dtime data-monospace',
                    'Δt&nbsp;:',
                    '"&nbsp;"+(ssD.Dt*2).toFixed(4)'
                ],
                [],
                [,,'"left area:"'],
            ]
        },
        ///ulitimate force
        {
            //cssClass: '',
            clusters: [
                [   'force data-monospace',
                    'f<sub>ultimate</sub> = sign/(SY²PV)&nbsp;:',
                    '"&nbsp;"+rg.borbit.graphFW_lemma.fw.content.'+
                        'pix2values[stdMod.P2gix()].y[0].toFixed(4)'
                ]
                [,,'"left area:"'],
                [,,'"right area:"'],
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
                    _=>rg.P.some_value
                ]
                [],
                [],
            ]
        },
        ///empty row
        {
            clusters: [
                []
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
        studystep: 'proof',  //opt
        legendConf,
        spawnsClusterConf,   //opt
        updatesDataForCell,  //opt
        createsIdleFirstRow_forFormat, //opt
        overrides_global_css: //opt
        `
            .bsl-legend-root table {
                border: none;
            }
            .xxxmlegend td {
                border: none;
            }
            /*.mlegend td.align-to-right, .mlegend tr td:first-child {*/
            div.bsl-legend-root table.mlegend tr td {
                text-align: right;
            }
            /*hides caption completely, alternative way*/
            .mlegend tr:first-child {
                display: none;
            }
            `,
    });
    return;

    function spawnsClusterConf({ rowIx, clusterIx, }){
        ///for comment, see legend-tpl.js
        return mlegend.spawnsClusterConf_tpl({
            rowIx,
            clusterIx,
            legendConf,
            alignCaptionToRight: true,
        })
    }

    function updatesDataForCell({ rowIx, clusterIx, }){
        ///for comment, see legend-tpl.js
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