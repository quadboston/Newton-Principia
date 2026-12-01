//legend config. file, see README-sconf-legend.js
(function(){
const { eachprop, nspaste, ssF, rg, mlegend } =
        window.b$l.atree({ stdModList: {
            creates_mlegend,
      }});
return;


function creates_mlegend(){
    var legConf = { claim: { rows: [{ clusters: [[
        'angleBAD',
        'angle BAD : ',
        _=>-rg.AB.angleGrad.toFixed()+"ᵒ"
    ]]}]}};
    legConf.proof = nspaste( legConf.claim );
    legConf.proof.rows.push( { clusters: [[
        'L',
        'rectilinear angle : ',
        _=>-((rg.curveRotationAngle.angle+rg.originalGapTangent.angle)
           *180/Math.PI).toFixed()+"ᵒ"
    ]]});
    eachprop( legConf, (legendConf, studystep) => {
        createsLegend( studystep, legendConf );
    });
    return;

    function createsLegend( studystep, legendConf ){
        mlegend.conf2table({
            studystep,
            legendConf,
            noTableTitle: true,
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
            });
        }
    }
}
})();