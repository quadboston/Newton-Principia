//legend config. file, see README-sconf-legend.js
//todom lemmma JS is recoded, needs proofcheck,
(function(){
    const {
        nspaste, mat, sconf, ssF, rg, mlegend, ssD,
    } = window.b$l.atree({ stdModList: {
        creates_mlegend,
    }});
return;

function creates_mlegend() {
    const tablesConf = {};
    tablesConf.claim = {
        rows: [
        {
            clusters: [
                ['ABDPerACE','△ABD : △ACE',
                 _=>{
                        const ca = ssD.calculatedAreas;
                        return (ca.AFD.ABD/ca.AGE.ACE).toFixed(3);
                    }
                ],
            ]
        },
        {
            clusters: [
                ['ABDPerACE','AD² : AE²', _=>{
                    const AD = mat.p1_to_p2(rg.A.pos, rg.D.pos).abs;
                    const AE = mat.p1_to_p2(rg.A.pos, rg.E.pos).abs;
                    return ((AD/AE)**2).toFixed(3);}
                ]
            ]
        }]
    };
    createTable( 'claim', tablesConf.claim );
    tablesConf.proof = nspaste(tablesConf.claim);
    tablesConf.proof.rows[0].clusters.push(
        [
        //todom bug in text, curviliner area is
        //mentioned instead
        // 'Abd tp-Ace'
            ,
            '△Abd : △Ace',
            tablesConf.claim.rows[0].clusters[0][2]
        ]);
    tablesConf.proof.rows[1].clusters.push(
        [   'Ad tp-Ae',
            'Ad² : Ae²',
            tablesConf.claim.rows[1].clusters[0][2]
        ]);
    createTable( 'proof', tablesConf.proof );

    function createTable( studystep, legendConf ) {
        mlegend.conf2table({
            noTableTitle: true,
            studystep,
            legendConf,
            updatesDataForCell,
            createsIdleFirstRow_forFormat: _=>{},
        });

        //called whenever data changes (user moves point B)
        function updatesDataForCell({ rowIx, clusterIx, }) {
            return mlegend.updatesCluster_tpl({
                rowIx,
                clusterIx,
                legendConf,
                noEqualSignInNumber: true,
            })
        }
    }
}
})();