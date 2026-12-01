//legend config. file, see README-sconf-legend.js
(function(){
const { ssF, rg, mlegend } = window.b$l.atree({ stdModList: {
    creates_mlegend,
}});
return;


function creates_mlegend(){
    const legendConf = {
        table: {
            cssClass: 'studystep--proof studystep--corollary',
        },
        rows: [
            {
                clusters: [
                    [
                        //cell 1
                        //associated rgn (tp css class wihtout "tp")
                        'bd',
                        //caption
                        'bd',
                        //3rd cell data or data-function
                        'rg.bd.abs'
                    ],
                    //cluster 2
                    ['BD','BD','rg.BD.abs'],
                    ['bd-BD','r1=bd/BD','rg.bd.abs/rg.BD.abs'],
                    [
                        'limitRatio',
                        '(bx/BX)²',
                        '(rg.b.pos[0]/rg.B.pos[0])*(rg.b.pos[0]/rg.B.pos[0])'
                    ],
                ]
            },
            {
                //table row 2
                clusters: [
                    ['Ab','Ab','rg.Ab.abs'],
                    ['AB','AB','rg.AB.abs'],
                    ['Ab2-AB2','r2=Ab²/AB²','rg.Ab.abs2/rg.AB.abs2'],
                    ['', ' ', '""']
                ]
            },
            {
                //table row 3
                clusters: [
                    ['',' ','""'],
                    ['',' ','""'],
                    [
                        'claimRatio',
                        'r1/r2',
                        ()=> {
                            return rg.bd.abs/rg.BD.abs
                                /(rg.Ab.abs2/rg.AB.abs2);
                        }
                    ],
                    ['',' ','""']
                ]
            },
        ]
    };
    mlegend.conf2table({
        legendConf,
        noTableTitle: true,
        updatesDataForCell,
        createsIdleFirstRow_forFormat: _=>{},
    });
    function updatesDataForCell({ rowIx, clusterIx, }) {
        return mlegend.updatesCluster_tpl({
            rowIx,
            clusterIx,
            legendConf,
            noEqualSignInNumber: true,
        });
    }
}
})();