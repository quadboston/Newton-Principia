{ const { sn, sf, ssD, ssF } =
    window.b$l.atree({ ssFList: {
        builds_orbit_parameter_grid,
    }});

//this array speeds up conversion between q and t grids:
//sn( 'tix2qnode', ssD, [] );
//it elimiantes extra calculations and loops:
//name candidates
//  nearestToTixLowerQNode
//  nearest_to_tix_lower_qnode
//  tix__2__low_qnode
//this array speeds up conversion between q and s grids:
//sn( 'six2qnode', ssD, [] );

//builds grid for orbit parameter aka time, t, path, s.
//this requires array qix2o[qix][qnode_n] already built
//aka qix2o[qix].qnode_t
function builds_orbit_parameter_grid(
    w, //param. name, "t", "s",
){
    const qix2o = ssD.qix2orb;
    const qPOINTS = sf.qPOINTS;
    const qSTEPS = qPOINTS-1;
    const qRANGE = ssD.qRANGE;
    const qEND = ssD.qEND;
    const qSTART = ssD.qSTART;

    //property names
    const qnode_n = 'qnode_'+w;
    const dq_dn = 'dq_d'+w;
    const nix2qnode = w + 'ix2qnode';
    const nPOINTS = w+'POINTS';
    const nRANGE = w+'RANGE';
    const nSTEP = w+'STEP';

    //external variables
    const wix2qnode = sn( nix2qnode, ssD, [] );
    const wPOINTS = sf[nPOINTS];
    const wSTEPS = sf[ nPOINTS ]-1;
    const wRANGE = ssD[nRANGE] =
        qix2o[ qSTEPS ][qnode_n] - qix2o[0][qnode_n];
    const wSTEP = ssD[nSTEP] = wRANGE/wSTEPS;
    var wSTEP_inv = 1/wSTEP;

    //prepares the cycle via time, path, ... index
    //tix, six, ...
    let wnode_w = 0; //time at time grid nodes
    let qnode_w = 0; //time at q grid nodes
    let qix = 0;
    let qix_former = 0;
    let w_former = 0;
    wix2qnode.length = 0;
    wix2qnode[0] = {wnode_w, qix, qnode_w};
    wix2qnode[0][dq_dn] = qix2o[0][dq_dn];

    for( let wix = 0; wix<=wSTEPS; wix++ ){
        wnode_w = wix*wSTEP;
        ///looping qix until qnode_w exceed wnode_w
        while( wnode_w > qnode_w && qix < qSTEPS ){
            qix_former = qix;
            w_former = qnode_w;
            qix++;
            qnode_w = qix2o[qix][qnode_n];
        }
        const ww = wix2qnode[wix] = {
            qix: qix_former,
            qnode_q: qix2o[qix_former].q,
        };
        ww[qnode_n] = w_former;
        //needed only when used in time
        //interpolation alternative:
        ww[dq_dn] = qix2o[qix_former][dq_dn];

        qix = qix_former;
        qnode_w = w_former;
    }
    ssF['interpolates_'+w+'2q'] = interpolates_w2q;
    return;

    ///wInt - value to which to interpolate
    ///returned q can be out of range,
    ///outer function must check for this if needed,
    function interpolates_w2q( wInt ){
        if( wInt === null ) return null;
        const CR = sf.CURVE_REVOLVES;
        if( CR ) {
            //this does not change values of r, f,
            //dependent on wInt
            wInt = ( 2*wRANGE + wInt ) % wRANGE;
            var wix = Math.floor( wInt * wSTEP_inv );
            //this does not change values of r, f,
            //dependent on wix
            wix = ( wPOINTS + wix ) % wPOINTS;
        } else {
            ////checks overlap for non-CR orbits
            var wix = Math.floor( wInt * wSTEP_inv );
            if( wInt <= 0 || wix >= wPOINTS ) return null;
        }
        const nodeLow = wix2qnode[wix];
        const wLow = nodeLow[qnode_n];
        const qLow = nodeLow.qnode_q;

        let qixHigh = nodeLow.qix + 1;
        qixHigh = CR ? (qixHigh + qPOINTS ) % qPOINTS : qixHigh;
        const nodeHigh = qix2o[qixHigh];
        const wHigh = nodeHigh[qnode_n];
        const qHigh= nodeHigh.q;

        //wInt does not have to be above, below, or in the middle
        //of wLow, wHigh; the latter ones are just referenses,
        //similarily, nodeHigh and nodeLow are just refrences
        //"of monotonic dependence" t(q),
        const q_at_w = qLow + (wInt - wLow)*
            ( qHigh - qLow ) / (wHigh-wLow);
        //not sure what is faster, this should be faster, but
        //this makes bigger chopping on sagitta graph
        //const qAtPath = qLow + (wInt - wLow)*nodeLow.dq_dt;
        //but possibly is good when qix gap = 5,

        return q_at_w <= qEND && q_at_w >= qSTART ? q_at_w : null;
    }
}
}
