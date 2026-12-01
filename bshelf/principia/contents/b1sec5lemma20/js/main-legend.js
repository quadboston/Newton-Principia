//legend config. file, see README-main-legend.js
(function(){
const { eachprop, nspaste, mat, ssF, rg, mlegend } =
        window.b$l.atree({ stdModList: {
            creates_mlegend,
      }});
return;


function creates_mlegend(){
    const legendConf = { rows: [
        { clusters: [[
            'PT',
            'PT',
            _=>getValuesForCells().PT
          ]]
        },
        { clusters: [[
            'PR',
            'PR',
            _=>getValuesForCells().PR
          ]]
        },
        { clusters: [[
            '',
            'PR/PT',
            _=>getValuesForCells()['PR/PT']
          ]]
        },
    ]};
    mlegend.conf2table({
        studystep: 'proof',
        legendConf,
        noTableTitle: true,
        updatesDataForCell,
        createsIdleFirstRow_forFormat: _=>{}, //skips formatting
    });
    function updatesDataForCell({ rowIx, clusterIx, }){
        return mlegend.updatesCluster_tpl({
            rowIx,
            clusterIx,
            legendConf,
            noEqualSignInNumber: true,
        });
    }
    function getValuesForCells(){
        //todm this is a patch: do use Pr/Pt
        var PT = Math.abs( rg.T.value ) < 1e-20 ? 1 : rg.T.value;
        var wwR=rg.R.pos;
        var wwP=rg.P.pos;
        var PR = mat.unitVector( [wwR[0]-wwP[0], wwR[1]-wwP[1] ] ).abs;
        var PR_PT = (PR/PT);
        return {
            PT: PT.toFixed(2),
            PR: PR.toFixed(2),
            'PR/PT': PR_PT.toFixed(2)
        }
    }
}
})();