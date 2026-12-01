//legend config. file, see README-sconf-legend.js
(function(){
    const {
        eachprop, sconf, ssF, stdMod, mlegend,
    } = window.b$l.atree({ stdModList: {
        creates_mlegend,
    }});

    var lemma8Data=  {
        claim: {
            rows: [
                {
                    clusters: [
                        [ 'RAB', '△RAB : ', 'rg.RAB.area' ]
                    ]
                },
                {
                    clusters: [
                        [ 'RACB', '△RACB : ', 'rg.RACB.area' ],
                    ]
                },
                {
                    clusters: [
                        [ 'RAD', '△RAD : ', 'rg.RAD.area' ],
                    ]
                },
                {
                    clusters: [
                        [ '', '', '' ],
                    ]
                },
                {
                    clusters: [
                        [ 'RACB-RAB', '△RACB / △RAB : ',
                            getRatio('rg.RACB_RAB.ratio') ],
                    ]
                },
                {
                    clusters: [
                        [ 'RAD-RAB', '△RAD / △RAB : ',
                            getRatio('rg.RAD_RAB.ratio')
                        ],
                    ]
                },
            ]
        }
    };

    const crows = lemma8Data.claim.rows;
    lemma8Data.proof = {
        table: {
            cssClass: 'studystep--proof studystep--corollary',
        },
        rows: [
            {
                clusters: [
                    crows[0].clusters[0],
                    [ 'rAb', '△rAb : ', 'rg.rAb.area' ],
                ]
            },
            {
                clusters: [
                    crows[1].clusters[0],
                    [ 'rAcb', '△rAcb : ', 'rg.rAcb.area' ],
                ]
            },
            {
                clusters: [
                    crows[2].clusters[0],
                    [ 'rAd', '△rAd : ', 'rg.rAd.area' ],
                ]
            },
            {
                clusters: [
                    crows[3].clusters[0],
                    [ '', '', '' ],
                ]
            },
            {
                clusters: [
                    crows[4].clusters[0],
                    [ 'rAcb-rAb', '△rAcb / △rAb : ',
                        'rg.RACB_RAB.ratio' ],
                ]
            },
            {
                clusters: [
                        crows[5].clusters[0],
                        [ 'rAd-rAb', '△rAd / △rAb : ',
                        'rg.RAD_RAB.ratio' ],
                ]
            },
        ]
    };
    return;


    function getRatio(r) {
        return `
            rg.RAB.area < 0.001 ?
            "<span class='limit'>at limit<span>" : ${r};
        `;
    }

    // called once per page load
    function creates_mlegend() {
        eachprop( lemma8Data, (legendConf, key) => {
            createTable( key, legendConf );
        });
    }

    function createTable( studystep, legendConf ){
        mlegend.conf2table({
            noTableTitle: false,
            studystep,
            legendConf,
            updatesDataForCell,
            createsIdleFirstRow_forFormat: _=>{},
        });

        // called whenever data changes (user moves point B)
        function updatesDataForCell({ rowIx, clusterIx, }) {
            return mlegend.updatesCluster_tpl({
                rowIx,
                clusterIx,
                legendConf,
                noEqualSignInNumber: true,
            })
        }
    }
})();