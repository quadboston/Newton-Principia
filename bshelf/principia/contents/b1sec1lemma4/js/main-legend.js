//legend config. file, see README-sconf-legend.js
(function(){
const { ssF, rg, mlegend } = window.b$l.atree({ stdModList: {
    creates_mlegend,
}});
return;


function creates_mlegend(){
    var legendConf = {
        table: {
            cssClass: 'studystep--proof studystep--corollary' +
                ' __no-cluster-inner-border',
        },
        rows: [
        //column captions row
        {
            //cssClass: '',
            clusters: [
                //cluster 1
                [],
                [,,'"left area:"'],
                [,,'"right area:"'],
                [,,'"left / right ratio:"'],
            ]
        },
        //ratios row
        {
            //cssClass: '',
            clusters: [
                [,,'"bar to bar ratio:"'],
                [],
                [],
                [,,_=>"min:"+rg.barRatioMin.val+
                   "&nbsp;&nbsp;max:"+rg.barRatioMax.val
                ],
            ]
        },
        //bars sum row, comparing bar sums
        {
            //cssClass: '',
            clusters: [
                [ ,, '"bars&nbsp;sum:"' ],
                [ 'leftBarsArea',, _=>rg.leftBarsArea.value ],
                [ 'rightBarsArea',, _=>rg.rightBarsArea.value ],
                [ 'barsRatio',,
                    _=>rg.leftBarsArea.value/rg.rightBarsArea.value
                ],
            ]
        },
        //table row 4, comparing figures
        {
            //cssClass: '',
            clusters: [
                [ ,, '"figure:"' ],
                [ 'acE',, _=>rg.leftFunction.funArea ],
                [ 'prT',, _=>rg.rightFunction.funArea ],
                [ 'figuresRatio',,
                    _=>rg.leftFunction.funArea/rg.rightFunction.funArea
                ],
            ]
        },
        ]
    };
    mlegend.conf2table({
        tableCaption: 'Areas and Ratios',
        noTableTitle: false,
        legendConf,
        spawnsClusterConf,
        updatesDataForCell,
        overrides_global_css:`
            .bsl-legend-root table {
                border: none;
            }
            div.bsl-legend-root table.mlegend tr td {
                text-align: right;
            }
        `,
    });
    return;


    function spawnsClusterConf({ rowIx, clusterIx, }){
        return mlegend.spawnsClusterConf_tpl({
            rowIx,
            clusterIx,
            legendConf,
            noEqualSign: true,
            alignCaptionToRight : true,
        })
    }
    function updatesDataForCell({ rowIx, clusterIx, }){
        return mlegend.updatesCluster_tpl({
            rowIx,
            clusterIx,
            legendConf,
            noEqualSignInNumber: true,
        })
    }
}
})();