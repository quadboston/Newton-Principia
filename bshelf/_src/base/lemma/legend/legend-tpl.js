// contains templates which can be reused as "filters" in
// lemma's sconf-mlegend.js
(function(){
    const {
        ns, sn, $$, has, mat, sconf, rg, ssF, ssD, fldo, stripp,
        toreg,stdMod, sDomF, amode, mlegend,
    } = window.b$l.atree();
    //templates
    mlegend.spawnsClusterConf_tpl = spawnsClusterConf_tpl;
    mlegend.updatesCluster_tpl = updatesCluster_tpl;
    return;


    function spawnsClusterConf_tpl(farg){const{
        rowIx,
        clusterIx,
        legendConf,

        //default value is "doEqualSign as a cell"
        //beside of this parameter, there is a twin
        //parameter named updatesCluster_tpl::noEqualSignInNumber
        //in value-table cell,
        //both pars do default to adding "=",
        noEqualSign,
        //optional
        alignCaptionToRight,
    }=stripp(farg);
        var cluster = legendConf.rows[ rowIx ].clusters[ clusterIx ];
        var clusterKey = rowIx + '-' + clusterIx + '-cell';
        var tpCssName = cluster[0];
        let clusterCaption = cluster[1];
        return {
            tpCssName,
            clusterKey,
            clusterCaption,
            noEqualSign: typeof noEqualSign === 'undefined' ?
                true : noEqualSign,
            alignCaptionToRight,
        };
    }

    function updatesCluster_tpl({
        rowIx,
        clusterIx,
        legendConf,
        noEqualSignInNumber,
    }){
        if( !fldo.solvable_orbit ) return;
        const clData =
            legendConf.rows[ rowIx ].clusters[ clusterIx ][2];
        if( typeof clData === 'function' ){
            var res = clData();
        } else {
            //if clData falsy then ''
            //else if non-empty-string is expected
            var res = clData ? eval( clData ) : '';
        }
        const equalSignInNumb =
            typeof noEqualSignInNumber === 'undefined' ? '' :
            (noEqualSignInNumber ? '' : '=');
        const equal = typeof res === 'number'?
            equalSignInNumb : '';
        res = typeof res === 'number'?
            res.toFixed(3) : ( res || ' ' );
        return { clusterCellIx: 1, htmlbody: equal + res, };
    }
})();