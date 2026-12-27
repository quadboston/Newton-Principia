///adds Q and P sliders for
///for dq and body in
///models in propopositions 6-17 in Principia
(function(){
const {sn, nspaste, fldo, ssD,stdMod, sconf, rg, ssF, CONST_MODEL} =
        window.b$l.atree({ ssFList: {
            creates_kepler_P_acceptPos,
            creates_kepler_Q_acceptPos
        }});
const graphArray = sn( 'graphArray', stdMod, [] );
const FREEt = CONST_MODEL.FREEt;
const FREEs = CONST_MODEL.FREEs;
const FREEq = CONST_MODEL.FREEq;
return;


function creates_kepler_P_acceptPos( rgOrb ){
    return ( newPos => { //becomes rg.P_acceptPos =
        //we do employ a crude search for P, because it is
        //not a part of calculational model and has
        //only decorational importance
        const qix = double_round_search( newPos, 10 );
        rg.P.qix = qix;
        ssF.Pqix2PNeighbors();
        ssF.lemmaState2hideDragPoints();
        stdMod.model8media_upcreate();
    });
}

function creates_kepler_Q_acceptPos( rgOrb ){
    const qix2orb = ssD.qix2orb;
    return ( newPos => { //rg.Q_acceptPos =
        if( rg.P.skipPoint ) return;
        const qix = rg.P.qix;
        var Qqix = double_round_search(newPos,10,!!'skip');
        if( Qqix === null || Qqix === qix ) return;
        switch( ssD.FREEv ){
            case FREEt:
                let tt = qix2orb[ Qqix ].qnode_t;
                var Dt = tt - qix2orb[ qix ].qnode_t;
                if( Dt<ssD.tSTEP*(sconf.Q_SLIDER_DELTA_qix_MIN_GAP+1 )||
                    //todom this is pointless sconf.DT_SLIDER_MAX
                    //it must be automatic: tRange*0.2 f.e.
                    sconf.DT_SLIDER_MAX <= Dt ) return;
                ssD.Dt = Dt;
            break;
            case FREEs:
                let ss = qix2orb[ Qqix ].qnode_s;
                let Ds = ss - qix2orb[ qix ].qnode_s;
                var q = qix2orb[ Qqix ].q;
                let tplus = ssF.interpolates_q2t( q );
                if( !tplus ) return;
                var Dt = tplus - qix2orb[ qix ].qnode_t;
                if( Dt<ssD.tSTEP*(sconf.Q_SLIDER_DELTA_qix_MIN_GAP+1 )||
                    //todom this is pointless sconf.DT_SLIDER_MAX
                    //it must be automatic: tRange*0.2 f.e.
                    sconf.DT_SLIDER_MAX <= Dt ) return;
                //ssD.Dt = Dt;
                //prevents Q come to close to P
                //if( sconf.DS_SLIDER_MAX <= Ds ) return;
                ssD.Ds = Ds;
            break;
            case FREEq:
                var q = qix2orb[ Qqix ].q;
                let Dq = q - qix2orb[ qix ].q;
                if( Dq <=0 || Dq >= sconf.DQ_SLIDER_MAX ) return;
                ssD.Dq = Dq;
                //ssD.Dt = Dq/rg.P.dt_dq;
            break;
        }
        ssF.builds_sagitta8fQR( rgOrb );
        ssF.builds_orbGraphData( rgOrb );
        stdMod.model8media_upcreate();
    });
}

///does two searches, first sparse
///and the second - precise,
function double_round_search(
    //point to which search distance
    r,
    //how much to speed up, optional, default = 1
    STEP,
    //do skip points with point.skipPoint
    skip_point
){
    STEP = STEP || 1;
    const q2o = ssD.qix2orb;
    const len = q2o.length;
    const ROUNDS = STEP>1 ? 2 : 1;
    //ccc( 'len='+len+ ' STEP='+STEP );
    let qix_closest = null;
    let min;
    let qixStart = 0;
    let qixEnd = len-1;
    for( rix=0; rix<ROUNDS; rix++ ){
        if( rix === 1 ){
            if( qix_closest !== null ){
                qixStart = Math.max(0,qix_closest-STEP);
                qixEnd = Math.min(len-1, qixStart+STEP*2);
                //ccc( qixStart, qix_closest, qixEnd );
            }
            //else: still nothing is found, do
            //full search
            STEP = 1;
        }
        for( let qix=qixStart; qix<=qixEnd; qix+=STEP ){
            const point = q2o[qix];
            if( skip_point && point.skipPoint ) continue;
            const pos = point.rr;
            const x = r[0]-pos[0];
            const y = r[1]-pos[1];
            const d2 = x*x + y*y;
            if( qix_closest === null || min>d2 ){
                min = d2;
                qix_closest = qix;
            }
        }
    }
    return qix_closest;
}
})();