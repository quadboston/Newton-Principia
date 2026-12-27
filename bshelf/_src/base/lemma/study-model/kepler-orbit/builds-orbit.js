{const{
    sn, has, haz, mcurve, fldo, flcs, amode, rg, sconf, ssD, ssF,
} = window.b$l.atree({ ssFList:{ buildsOrbit} });
const qix2orb = sn( 'qix2orb', ssD, [] );
//this value matters only for nice graphs, it is not principal
//is this value 10000 or 1e+200
const MAX_ACCEPTED_FORCE = 100000;


function buildsOrbit (rgOrb){
    fldo.solvable_orbit = true;
    flcs['flcs--non-solvable_orbit'] = false;
    flcs['flcs--solvable_orbit'] = true;
    const foldPoints = sn( 'foldPoints', ssD, [] );

    //local shortcuts
    const qPOINTS = sconf.qPOINTS;
    const qSTEPS = sconf.qPOINTS-1;
    const qSTEP = ssD.qSTEP;
    const qSTART = ssD.qSTART = sconf.curve.qSTART;
    const bodyq2pos = rgOrb.bodyq2pos;
    const qix2o = qix2orb; //local for speed
    const qoffset2qix = 1/ssD.qRANGE*qSTEPS;

    qix2o.length = 0;
    foldPoints.length = 0;
    for (var qix = 0; qix<qPOINTS; qix++ ){
        var bP = qix2o[ qix ] = mcurve.planeCurveDerivatives(
            bodyq2pos,
            qSTART + qix * qSTEP,
            rg.S.pos,
        );
        bP.qix = qix;
        var {
            rr,
            ds_dq, //|d𝗿/dq|
            r2,
            Mu,
            sinOmega, //for Kepler's motion, f = vₜ²/R/sin(w)
            c,
            bk,
        } = bP;
        bP.dq_ds = 1/ds_dq;

        //patch: provides positive speed ds_dt and positive time,
        //especially when orbit curve has gaps,
        //otherwise, in prop6 causes bug of negative time index
        //todm polish theoretical framework, do avoid "abs" patch:
        Mu = Math.abs(Mu);
        // Kepler's motion: rvₜsin(w) = M
        // f = M²/(Rr²cos³(P/2-w))

        //----------------------------------------------------------
        // //\\ ultimate Force
        //----------------------------------------------------------
        //for "kepler force" which shape is defined by curve geomety,
        //direction of force is honored,
        //ultForce = //in Vect Calc context
        //-bₖ * 1/(SY² * PV), //in prop6, cor.3: context
        const ultForce = -bk * c / (r2*sinOmega*sinOmega*sinOmega)
            * 2; //2 is for exact numerical equality with cor. 3.
        //proof:
        //  c/sinOmega = 1/(Rc * sinOmega) = 2/PV,
        //  r²*sinOmega² = SY²
        //  2f = ultForce = -bₖ / (SY²*PV);
        //  𝗳 = f * 𝗲. //Vect. Calc.
        const absForce = Math.abs(ultForce);
        if( absForce === Infinity || MAX_ACCEPTED_FORCE < absForce ){
            foldPoints.push( [ rr[0], rr[1] ] );
            bP.nonSolvablePoint = true;
            fldo.solvable_orbit = false;
            flcs['flcs--non-solvable_orbit'] = true;
            flcs['flcs--solvable_orbit'] = false;
        }
        bP.ultForce = ultForce;
        //----------------------------------------------------------
        // \\// ultimate Force
        //----------------------------------------------------------

        //------------------------------------------
        // //\\ preparing time array
        //------------------------------------------
        //meaning: dq_dt = dq/dt
        if( 0 === qix ) {
            //setting ds_dt to any value v0
            //var ds_dt = v0
            //established initial body speed v0 for
            //an entire lemma
            var ds_dt = 1;

            var M_v0 = ssD.M_v0 = Mu * ds_dt;
            var qnode_t = 0;
            var qnode_s = 0;
            var dq_dt = ds_dt/ds_dq;
        } else {
            var ds_dt = M_v0 / Mu;
            var qnode_s = qnode_s + qSTEP * ds_dq;
            //in real word, the solution can be with dq_dt < 0,
            //backward in time in respect to parameter q,
            //we excluded this
            //case making Mu > 0,
            var dq_dt = ds_dt/ds_dq;
            var qnode_t = qnode_t + qSTEP / dq_dt;
        }
        bP.qnode_t = qnode_t; //time at curve par. q
        bP.qnode_s = qnode_s;
        bP.ds_dt = ds_dt;
        bP.dq_dt = dq_dt;
        //------------------------------------------
        // \\// preparing time array
        //------------------------------------------
    }
    ssD.qEND = qix2o[ qSTEPS ].q;
    ssF.q2qix = q2qix;
    ssF.interpolates_q2t = interpolates_q2t;
    ssF.interpolates_q2s = interpolates_q2s;
    //these two lines may be separated from build
    //orbit in other books
    ssF.builds_orbit_parameter_grid('t');
    ssF.builds_orbit_parameter_grid('s');
    return;

    ///gets qix nearest to q,
    ///places qix in boundaries [0,qSTEPS] and returns
    function q2qix(q){
        const qix = Math.round( (q-qSTART)*qoffset2qix );
        return Math.max( 0, Math.min( qSTEPS, qix ) );
    }
    function interpolates_q2t( q ){
        if( q === null ) return null;
        const i2o = ssD.qix2orb;
        const qix1 = q2qix(q);
        const qix2 = qix1>0 ? qix1-1: qix1+1;
        const q1 = i2o[qix1].q;
        const q2 = i2o[qix2].q;
        const t1 = i2o[qix1].qnode_t;
        const t2 = i2o[qix2].qnode_t;
        return t2 + (t1-t2)*(q-q2)/(q1-q2);
    }
    function interpolates_q2s( q ){
        if( q === null ) return null;
        const i2o = ssD.qix2orb;
        const qix1 = q2qix(q);
        const qix2 = qix1>0 ? qix1-1: qix1+1;
        const q1 = i2o[qix1].q;
        const q2 = i2o[qix2].q;
        const s1 = i2o[qix1].qnode_s;
        const s2 = i2o[qix2].qnode_s;
        return s2 + (s1-s2)*(q-q2)/(q1-q2);
    }
}
}
