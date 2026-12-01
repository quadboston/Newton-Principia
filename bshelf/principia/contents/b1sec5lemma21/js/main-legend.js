//legend config. file, see README-main-legend.js
(function(){
const { $$, eachprop, nspaste, mat, ssF, rg, mlegend } =
        window.b$l.atree({ stdModList: {
            creates_mlegend,
      }});
return;


function creates_mlegend(){
    const grad = '<sup>ᵒ</sup>';
    const rad2grad = 180/Math.PI;
    const legendConf = { rows: [
        {
            cssClass: 'aspect--off-english',
            clusters: [
                [
                    'a',
                    'c = CO =',
                    _=>rg.a.value.toFixed(3)
                ],
                [
                    'b',
                    '1-c = OB =',
                    _=>rg.b.value.toFixed(3)
                ]
            ]
        },
        {
            clusters: [
                [
                    'angleBCM aspect--off-model',
                    'angle BCM', //eta
                    _=>(rg.angleBCM*rad2grad).toFixed(1) + grad
                ],
                [
                    'angleBCM aspect--off-english',
                    'eta = B<sup>C</sup>M = ', //eta
                    _=>(rg.angleBCM*rad2grad).toFixed(1) + grad
                ],
            ]
        },
        {
            cssClass: 'aspect--off-model',
            clusters: [
                [
                    'beta aspect--off-model',
                    'angle CBA',
                    _=>(rg.beta.value*rad2grad).toFixed(1) + grad
                ],
                [
                    'alpha',
                    'angle BCA',
                    _=>(rg.alpha.value*rad2grad).toFixed(1) + grad
                ],
            ],
        },
        {
            cssClass: 'aspect--off-english',
            clusters: [
                [
                    'beta',
                    'beta = C<sup>B</sup>A = ',
                    _=>(rg.beta.value*rad2grad).toFixed(1) + grad
                ],
                [
                    'alpha',
                    'alpha = B<sup>C</sup>A = ',
                    _=>(rg.alpha.value*rad2grad).toFixed(1) + grad
                ],
            ]
        },
    ]};
    mlegend.conf2table({
        studystep: 'proof',
        legendConf,
        noTableTitle: true,
        spawnsClusterConf,
        updatesDataForCell,
        columnWidths: ['XXXXXXX', 'XX', 'XXXXXXX', 'XX' ],
    });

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
            noEqualSignInNumber: true,
            alignCaptionToRight: true,
        });
    }
}
})();