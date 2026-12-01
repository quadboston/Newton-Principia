//legend config. file, see README-sconf-legend.js
(function(){
    const {
        eachprop, sconf, ssF, mlegend,
    } = window.b$l.atree({ stdModList: {
        creates_mlegend,
    }});
return;

//todom in cor1, the second cluster must be hidden, but
//it creates empty cells,
//todom it is not clear how visibility is provided for rows,
//it must be automated via row css in legend.js
function creates_mlegend() {
    const lemma7Data = { claim: { rows: [
        {
            clusters: [
                [ 'AB', 'AB : ', getVal('rg.AB.abs', '0.000') ]
            ]
        },
        {
            clusters: [
                [ 'AD', 'AD : ', getVal('rg.AD.abs', '0.000') ]
            ]
        },
        {
            clusters: [
                [ 'arc-AB', 'arc ACB : ',
                    getVal('rg.AB.arcLen', '0.000') ]
            ]
        },
        {
            clusters: [[]] //small space
        },
        {
            clusters: [
                [ 'claimRatio', 'AD / AB : ',
                    getLineRatio('AD', 'AB') ]
            ],
        },
        {
            clusters: [
                [ 'claimRatio', 'arc ACB / AB : ',
                    getArcRatio('AB', 'AB') ]
            ],
        },
        {
            clusters: [[]] //small space
        }
    ]}};
    let crows = lemma7Data.claim.rows;

    lemma7Data.proof = { rows: [
        {
            clusters: [
                crows[0].clusters[0],
                [ 'Ab', 'Ab : ',
                    getVal('rg.Ab.abs', 'rg.Ab.abs')
                ]
            ],
        },
        {
            clusters: [
                crows[0].clusters[0],
                [ 'Ab', 'Ab : ',
                    getVal('rg.Ab.abs', 'rg.Ab.abs')
                ]
            ],
        },
        {
            clusters: [
                crows[1].clusters[0],
                ['Ad', 'Ad : ',
                    getVal('rg.Ad.abs', 'rg.Ab.abs')
                ]
            ],
        },
        {
            clusters: [
                crows[2].clusters[0],
                ['arc-Ab', 'arc Acb : ',
                    getVal('rg.Ab.arcLen', 'rg.Ab.abs')
                ]
            ],
        },
        {
            clusters: [[],[]], //small space
        },
        {
            clusters: [
                crows[4].clusters[0],
                ['proofRatio', 'Ad / Ab : ',
                    getVal('(rg.Ad.abs.toFixed(3)/rg.Ab.abs.toFixed(3))'+
                    '.toFixed(3)', '1.000')
                ]
            ],
        },
        {
            clusters: [
                crows[5].clusters[0],
                [ 'proofRatio', 'arc Acb / Ab : ',
                    getVal('(rg.Ab.arcLen.toFixed(3)/rg.Ab.abs.toFixed(3))' +
                    '.toFixed(3)', '1.000') ]
            ],
        },
    ]};

    // all 3 corollaries defined as one big table so framework
    // updates their data properly
    // rows shown/hidden in media-upcreate.js, based on which
    // cor is selected
    lemma7Data.corollary = { rows: [
        //corollary 1
        {clusters:[
            ['BF', 'BF : ', 'rg.BF.abs' ],
            []]},
        {clusters:[
            crows[2].clusters[0],
            []]}, //arc ACB
        {clusters:[[], []]},
        {clusters:[
            [ 'BF', 'BF / arc ACB : ',getCor1Ratio() ],
            []]},
        //corollary 2
        {clusters:[
            crows[1].clusters[0],
            []]}, //AD
        {clusters:[
            [ 'AE', 'AE : ', 'rg.AE.abs'],
            []]},
        {clusters:[
            crows[0].clusters[0],
            []]}, //AB
        {clusters:[
            crows[2].clusters[0],
            []]}, //arc ACB
        {clusters:[[], []]},
        {clusters:[
            [ 'AE', 'AE / AD : ', getLineRatio('AE', 'AD') ],
            []
        ]},
        {clusters:[
            [ 'AB', 'AB / AD : ', getLineRatio('AB', 'AD') ],
            []]},
        {clusters:[
            [ 'AD', 'arc ACB / AD : ', getArcRatio('AB', 'AD') ],
            []]},
        //corollary 3
        {clusters:[ crows[0].clusters[0], []]},
        {clusters:[ crows[1].clusters[0], crows[4].clusters[0]]},
        {clusters:[ crows[2].clusters[0], crows[5].clusters[0]]},
        {clusters:[
            [ 'BF', 'BF : ', 'rg.BF.abs' ],
            [ 'BF', 'BF / AB : ', getLineRatio('BF', 'AB') ]]},
        {clusters:[
            [ 'AE', 'AE : ', 'rg.AE.abs'],
            [ 'AE', 'AE / AB : ', getLineRatio('AE', 'AB') ]]},
        {clusters:[
            [ 'BG', 'BG : ', 'rg.BG.abs' ],
            [ 'BG', 'BG / AB : ', getLineRatio('BG', 'AB') ]]},
    ]};
    eachprop( lemma7Data, (legendConf, studystep) => {
        createTable( studystep, legendConf );
    });
}

function createTable( studystep, legendConf ) {
    mlegend.conf2table({
        noTableTitle: true,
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

// when AB <= NON_ZERO_A_PREVENTOR we're rounding to zero because
// the calculations become innaccurate at small values
// param val: calculated value for when AB > 0.01
// param zero: value to display at "zero" condition
function getVal(val, zero) {
    return `
        rg.AB.abs.toFixed(3) <= sconf.NON_ZERO_A_PREVENTOR ?
            ${zero} : ${val};
    `;
}

// coding these as strings is bad practice,
function getLineRatio(line1, line2) {
    return `
        rg.AB.abs.toFixed(3) <= sconf.NON_ZERO_A_PREVENTOR ?
        "<span class='limit'>at limit<span>" :
        (rg.${line1}.abs.toFixed(3)/rg.${line2}.abs.toFixed(3))
        .toFixed(3)
    `;
}

function getArcRatio(arc, line) {
    return `
        rg.AB.abs.toFixed(3) <= sconf.NON_ZERO_A_PREVENTOR ?
        "<span class='limit'>at limit<span>" :
        (rg.${arc}.arcLen.toFixed(3)/rg.${line}.abs.toFixed(3))
        .toFixed(3)
    `;
}

function getCor1Ratio() {
    return `
        rg.AB.abs.toFixed(3) <= sconf.NON_ZERO_A_PREVENTOR ?
        "<span class='limit'>at limit<span>" :
        (rg.BF.abs.toFixed(3)/rg.AB.arcLen.toFixed(3)).toFixed(3)
    `;
}
})();