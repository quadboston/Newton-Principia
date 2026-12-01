//legend config. file, see README-sconf-legend.js
(function(){
const { eachprop, nspaste, ssF, rg, mlegend } =
        window.b$l.atree({ stdModList: {
            creates_mlegend,
      }});
return;


function creates_mlegend(){
    const legendConf = { rows: [
        { clusters: [[
            'speed-at-P',
            'velocity',
            _=>{
                const sp = getSpeed();
                return sp ? sp.toFixed(3) : '...';
            }
          ]]
        },
        { clusters: [[
            'SP',
            'perpendicular',
            _=>rg.P.p.abs
          ]]
        },
        { clusters: [[
            '',
            'perpendicular * velocity',
            _=>{
                const sp = getSpeed();
                if( sp ){
                    return (sp * rg.P.p.abs).toFixed(3);
                } else {
                    return '...';
                }
            }
          ]]
        },
    ]};
    mlegend.conf2table({
        studystep: 'corollary',
        legendConf,
        noTableTitle: true,
        updatesDataForCell,
        createsIdleFirstRow_forFormat: _=>{}, //skips formatting
    });
    // called whenever data changes (user moves point B)
    function updatesDataForCell({ rowIx, clusterIx, }){
        return mlegend.updatesCluster_tpl({
            rowIx,
            clusterIx,
            legendConf,
            noEqualSignInNumber: true,
        });
    }
    function getSpeed(){
        const stepIx = rg.stepIx.value;
        const speed = rg.speeds.vect[stepIx-1];
        if( speed ){
            const vx = speed[0].toFixed(3);
            const vy = speed[1].toFixed(3);
            const vabs = Math.sqrt( vx*vx + vy*vy );
            return vabs;
        } else {
            //todm why is this?
            return '';
        }
    }
}
})();