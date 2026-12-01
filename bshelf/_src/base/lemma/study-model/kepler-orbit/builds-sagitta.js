{const {   sn, nspaste, has, flcs, stdMod, sf, rg, ssD, ssF,
       } = window.b$l.atree({ ssFList: {
           builds_sagitta8fQR,
           Pqix2PNeighbors,
       }});

function builds_sagitta8fQR( rgOrb ){
    const CR = sf.CURVE_REVOLVES;
    const qPOINTS = sf.qPOINTS;
    const qSTEP = ssD.qSTEP;
    const bodyq2xy = rgOrb.bodyq2xy;
    const qix2o = ssD.qix2orb;

    //moves constants into closure for speed,
    //perhaps furhter, JIT moves them directly into
    //interpolates_t2q() context,
    const tPOINTS = sf.tPOINTS;
    const tSTEP_inv = 1/ssD.tSTEP;
    const tRANGE = ssD.tRANGE;
    const tix2qnode = ssD.tix2qnode;
    let Dsmax = 0;

    for( let qix=0; qix<qPOINTS; qix++ ) {
        const bP = qix2o[ qix ]; //bodyPoint
        bP.skipPoint = bP.nonSolvablePoint;
        if( bP.skipPoint ) continue;
        if( sf.FORCE_CALCULATION_IS_BASED_ON_TIME ){
            if( !buildsSagitta( bP ) ){
                bP.skipPoint = true;
                continue;
            }
        } else {
            bP.qplus = bP.q + ssD.Dq;
            bP.rrplus = bodyq2xy( bP.qplus );
            //plan
            //gets fork for qix
            //gets s by interpolating
            //gets Ds
            //adapts dsmax
            //dsmax = Math.max( Dsmax, Ds );
        }
        bP.fQR = stdMod.calcs_fQR({
            qplus: bP.qplus,
            bP,
            bodyq2xy,
        });
    }
    Pqix2PNeighbors();
    //changes only flcs
    ssF.lemmaState2hideDragPoints();
    return;

    ///todom correct scenario by using bodyq2xy.qstart and
    ///qend
    function buildsSagitta( bP ){
        const Dt = ssD.Dt;
        const qnode_t = bP.qnode_t;
        //--------------------------------
        // //\\ interpolates_t2q
        //--------------------------------
        var qplus = interpolates_t2q( qnode_t + Dt );
        if( !qplus || qplus<=0 || qplus>sf.qSTEPS ) return false;
        bP.qplus = qplus;
        const rrplus = bodyq2xy( qplus );

        var qminus = interpolates_t2q( qnode_t - Dt );
        if( !qminus || qminus<=0 || qminus>sf.qSTEPS ) return false;
        bP.qminus = qminus;
        const rrminus = bodyq2xy( qminus );

        const rr = bP.rr; //origin to P
        const r2 = bP.r2; //S to P
        bP.rrplus = rrplus;
        bP.rrminus = rrminus;
        //--------------------------------
        // \\// interpolates_t2q
        //--------------------------------
        const s0 = (rrplus[0]+rrminus[0]-2*rr[0])*0.5;
        const s1 = (rrplus[1]+rrminus[1]-2*rr[1])*0.5;
        const rrr = bP.rrr;
        //when sagitta is collinear to rrr, then sign > 0
        const sign = Math.sign( rrr[0]*s0 + rrr[1]*s1 );
        const sagittaAbs = Math.sqrt( s0*s0+s1*s1 );
        bP.sagitta = sign * sagittaAbs;
        bP.sagittaVector = [s0, s1];
        return true;
    }

    ///tInt - time in which to interpolate
    ///returned q can be out of range,
    ///outer function must check for this if needed,
    function interpolates_t2q( tInt ){
        if( CR ) {
            tInt = ( 2*tRANGE + tInt ) % tRANGE;
            var tix = Math.floor( tInt * tSTEP_inv );
            tix = ( tPOINTS + tix ) % tPOINTS;
        } else {
            ////checks overlap for non-CR orbits
            var tix = Math.floor( tInt * tSTEP_inv );
            if( tInt <= 0 || tix >= tPOINTS ) return;
        }
        const bLow = tix2qnode[tix];
        const tLow = bLow.qnode_t;
        const qLow = bLow.qnode_q;

        let qixHigh = bLow.qix + 1;
        qixHigh = CR ? (qixHigh + qPOINTS ) % qPOINTS : qixHigh;
        const bHigh = qix2o[qixHigh];
        const tHigh = bHigh.qnode_t;
        const qHigh= bHigh.q;

        //not sure what is faster
        const qAtTime = qLow + (tInt - tLow)*
            ( qHigh - qLow ) / (tHigh-tLow);
        //this makes bigger chopping on sagitta graph
        //const qAtTime = qLow + (tInt - tLow)*bLow.dq_dt;
        //but possibly is good when qix gap = 5,

        return qAtTime;
    }
}

function Pqix2PNeighbors(){
    const rgP = rg.P;
    const Porb = ssD.qix2orb[ rgP.qix ];
    nspaste( rgP.pos, Porb.rr );
    if( Porb.skipPoint ) {
        ssF.fcls_toggle_yes8no( 'sagittable-p', false );
        return;
    }
    ssF.fcls_toggle_yes8no( 'sagittable-p', true );
    rgP.qplus = Porb.qplus;
    nspaste( rg.Q.pos, Porb.rrplus );
    if( sf.FORCE_CALCULATION_IS_BASED_ON_TIME ){
        nspaste( rg.rrminus.pos, Porb.rrminus );
        rgP.qminus = Porb.qminus;
    }
}
}
