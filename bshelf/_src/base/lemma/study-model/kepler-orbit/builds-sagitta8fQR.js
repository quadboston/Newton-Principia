{const {   sn, nspaste, has, haz, flcs, stdMod, sf, rg, ssD, ssF,
           CONST_MODEL,
       } = window.b$l.atree({ ssFList: {
           builds_sagitta8fQR,
           Pqix2PNeighbors,
       }});
const FREEt = CONST_MODEL.FREEt;
const FREEs = CONST_MODEL.FREEs;
const FREEq = CONST_MODEL.FREEq;

function builds_sagitta8fQR( rgOrb ){
    const bodyq2pos = rgOrb.bodyq2pos;
    const qix2o = ssD.qix2orb;
    const qPOINTS = sf.qPOINTS;
    const qSTART = qix2o[ 0 ].q;
    const qEND = qix2o[ qPOINTS-1 ].q;
    for( let qix=0; qix<qPOINTS; qix++ ) {
        //bodyPoint
        const bP = qix2o[ qix ];
        bP.sagitta = null;
        bP.fQR = null;
        bP.rrplus = null;
        bP.qplus = null;
        var tplus = null;
        var splus = null;
        bP.skipPoint = bP.nonSolvablePoint;
        if( bP.skipPoint ) continue;
        switch ( ssD.FREEv ){
          case FREEt:
            var tplus = bP.qnode_t + ssD.Dt;
            var qplus = ssF.interpolates_t2q( tplus );
            var splus = ssF.interpolates_q2s( qplus );
            break;
          case FREEs:
            var splus = bP.qnode_s + ssD.Ds;
            var qplus = ssF.interpolates_s2q( splus );
            var tplus = ssF.interpolates_q2t( qplus );
            break;
          case FREEq:
            ////this case is never elaborated and never used
            var qplus = bP.q + ssD.Dq;
            if( qplus <= qEND && qplus >= qSTART ){
                var tplus = ssF.interpolates_q2t( qplus );
                var splus = ssF.interpolates_q2s( qplus );
            }
            break;
          default: throw "free variable is undefined";
        }
        if( qplus !== null ){
            bP.qplus = qplus;
            bP.rrplus = bodyq2pos( qplus );
            bP.Dq = qplus - bP.q;
            if( tplus !== null ){
                bP.Dt = tplus - bP.qnode_t;
                buildsSagitta( bP );
            }
            if( splus !== null ){
                bP.Ds = splus - bP.qnode_s;
                bP.fQR = stdMod.calcs_fQR( bP );
            }
        }
    }
    Pqix2PNeighbors();
    //changes only flcs
    ssF.lemmaState2hideDragPoints();
    return;

    function buildsSagitta( bP ){
        const Dt = bP.Dt;
        // //\\ interpolates_t 2 qplus
        var tplus = bP.qnode_t + Dt;
        var qplus = ssF.interpolates_t2q( tplus );
        if( qplus === null ){
            bP.sagitta = null;
            return;
        }
        const rrplus = bodyq2pos( qplus );
        // \\// interpolates_t 2 qplus

        // //\\ interpolates_t 2 qminus
        var qminus = ssF.interpolates_t2q( bP.qnode_t - Dt );
        if( qminus === null ){
            bP.sagitta = null;
            return;
        }
        const rrminus = bodyq2pos( qminus );
        // \\// interpolates_t 2 qminus

        const rr = bP.rr; //origin to P
        const s0 = (rrplus[0]+rrminus[0]-2*rr[0])*0.5;
        const s1 = (rrplus[1]+rrminus[1]-2*rr[1])*0.5;
        //when sagitta is collinear to rrr, then sign > 0
        const rrr = bP.rrr;
        const sign = Math.sign( rrr[0]*s0 + rrr[1]*s1 );
        const pureSagitta = sign * Math.sqrt( s0*s0+s1*s1 );
        //note, it is not divided on Dt*Dt:
        bP.sagittaVector = [s0, s1];

        ///establishes bP if t is main variable
        bP.rrminus = rrminus;
        bP.qminus = qminus;
        if( ssD.FREEv === FREEt ){
            bP.rrplus = rrplus;
            bP.qplus = qplus;
            bP.sagitta = pureSagitta;
        } else {
            bP.sagitta = pureSagitta / (Dt*Dt);
        }
        //good debug
        /*
        if( q ix === 53 )
            c cc( ssD.FREEv +
                ' Dt = ' + Dt.toFixed(6),
                ' qplus = ' + qplus.toFixed(6),
                ' qminus = ' + qminus.toFixed(6),
                ' s0=' + s0.toFixed(6),
                ' s1=' + s1.toFixed(6),
                ' sagitta = bP.sagitta=' + bP.sagitta.toFixed(6)
            );
        */
    }
}

function Pqix2PNeighbors(){
    const rgP = rg.P;
    nspaste( rgP, ssD.qix2orb[ rgP.qix ] );
    nspaste( rgP.pos, rgP.rr );
    ssF.flcs_toggle_yes8no( 'sagitta-dt', false );
    ssF.flcs_toggle_yes8no( 'sagitta-ds', false );
    if( rgP.skipPoint ) return;
    if( rgP.qplus !== null ){
        nspaste( rg.Q.pos, rgP.rrplus );
        ssD.Dq = rgP.Dq;
    }
    if( rgP.sagitta !== null ){
        ssD.Dt = rgP.Dt;
        ssF.flcs_toggle_yes8no( 'sagitta-dt', true );
        //todom clumsy, for lemmas which have this:
        if( has( rg, 'rrminus' ) ){
            nspaste( rg.rrminus.pos, rgP.rrminus );
        }
    }
    if( rgP.fQR !== null ){
        ssD.Ds = rgP.Ds;
        ssF.flcs_toggle_yes8no( 'sagitta-ds', true );
    }
}
}
