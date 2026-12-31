( function() {
const { sn, has, haz, rg, amode, stdMod, sconf, ssD, CONST_MODEL,
        fldo, sData, ssF }
    = window.b$l.atree({
        stdModList : {
            P2gix,
        },
        ssFList : {
            builds_orbGraphData,
        }
});
const graphArray = sn( 'graphArray', stdMod, [] );
const qix2orb = sn( 'qix2orb', ssD, [] );
return;


function P2gix(){
    return qix2orb[ rg.P.qix ].gix;
}

function builds_orbGraphData( rgOrb ){
    const ADD = amode.aspect === 'addendum';
    //shows correct force direction
    const SIGNED_FORCES = true; //was = ADD
    const ULTIM_NORM = !ADD && haz( sconf,
                        'NORMALIZE_BY_ULTIM_IN_NON_ADDEN' );
    const TIME_BASED = sconf.FREEv === CONST_MODEL.FREEt;
        //sconf.FORCE_CALCULATION_IS_BASED_ON_TIME;
    const PATH_IS_GRAPH_ABSCISS = sData.PATH_IS_GRAPH_ABSCISS;
    const qPOINTS = sconf.qPOINTS;
    const gPOINTS = sconf.gPOINTS;
    const qSTEPS = qPOINTS-1;
    const gSTEPS = gPOINTS-1;
    const graphPeriod = Math.max( 1, Math.floor( qSTEPS/gSTEPS ) );

    const known_force_law = sconf.force_law;
    rgOrb.graphFW_lemma.fw.content.xix2ycolumn = graphArray;

    //=================================================
    // //\\ finds max and establishes graphArray
    //=================================================
    graphArray.length = 0;
    var fQR_max = 0;
    var sagittaMax = -1;
    var instantForceMax = 0;
    let show_force_max = sconf.SHOW_FORMULAS.map( ()=>[] );
    let show_force_min = sconf.SHOW_FORMULAS.map( ()=>[] );
    var speedMax = 0;
    let forceSign = 1;
    for( let qix=0; qix<qPOINTS; qix++ ){
        const bP = qix2orb[ qix ];

        //todm poor design: should put data directly into bP
        bP.gix = Math.max(0,graphArray.length-1);
        //if( qix%graphPeriod && qix!==qSTEPS ) continue;

        let graphColumn = {
            qix,
            skipPoint: bP.skipPoint,
            rr : bP.rr,
            //remnant from roller coaster
            x : PATH_IS_GRAPH_ABSCISS ? bP.qnode_s : bP.r,
            y : [],
        };
        graphArray.push( graphColumn );

        //invalid point is skipped now
        if( bP.skipPoint ) continue;
        //below, valid point contrubutes more to max values
        //and to graphArray point

        const fQR = bP.fQR;
        const sagitta = bP.sagitta;
        const ds_dt = bP.ds_dt;
        if( known_force_law ){
            var instantForce = known_force_law(bP);
        } else {
            var instantForce = bP.ultForce;
        }
        bP.instantForce = instantForce;
        if( forceSign > 0 ){
            //once it happened -1, it stays -1,
            forceSign = Math.sign(instantForce) < 0 ? -1 : 1;
        }
        if( bP.sagitta !== null ){
            sagittaMax = Math.max( Math.abs( sagitta ), sagittaMax );
        }
        instantForceMax =
            Math.max( Math.abs( instantForce ), instantForceMax );
        if( bP.fQR !== null ){
            fQR_max = Math.max( Math.abs( fQR ), fQR_max );
        }
        speedMax = Math.max( speedMax, ds_dt );

        ///formulas predefined in sconf
        sconf.SHOW_FORMULAS.forEach( (f,fix) => {
            const val = f.fun(bP);
            const abs = Math.abs(val);
            if( typeof show_force_max[fix] === 'undefined' ){
                show_force_max[fix] = abs;
                show_force_min[fix] = abs;
            }
            if( show_force_min[fix] > abs ) {
                show_force_min[fix] = abs;
            }
            if( show_force_max[fix] < abs ) {
                show_force_max[fix] = abs;
            }
            graphColumn.y[4+fix] = val;
        });
    }
    //=================================================
    // \\// finds max and establishes graphArray
    //=================================================

    //=================================================
    // //\\ resets graphArray
    //=================================================
    graphArray.forceSign = forceSign;
    var garrLen = graphArray.length;
    const instantForceMax1 = 1/instantForceMax;
    if( fQR_max > 0 ){
        var fQR_max1 = ULTIM_NORM ? 1/instantForceMax : 1/fQR_max;
    }
    if( sagittaMax > 0 ){
        var sagittaMax1 = 1/sagittaMax;
    }
    const speedMax1 = 1/speedMax;

    //good debug:
    //c cc( 'sagittaMax='+sagittaMax.toFixed(6) );
    //c cc( 'fQR_max='+fQR_max.toFixed(6) );

    //we estimate the sign of force by the sign of some element,
    //if, in the future, this method become inaccurate,
    //this line needs modification,
    for( var gix = 0; gix<garrLen; gix++ ){
        const ga = graphArray[ gix ];
        const qix = ga.qix;
        const bP = qix2orb[ qix ];
        bP.gix = gix;
        let ds_dt = bP.ds_dt;
        ds_dt *= speedMax1;
        const inf = bP.instantForce;
        if( !ga.skipPoint ){
            ////avoids points already labeled as garbage
            ga.y[0]= instantForceMax1 *
                (SIGNED_FORCES ? inf : Math.abs(inf));
            if( bP.fQR !== null  && fQR_max > 0 ){
                ga.y[1]= fQR_max1 *
                    (SIGNED_FORCES ? bP.fQR : Math.abs(bP.fQR)) ;
            }
            ga.y[2]=ds_dt;
            if( bP.sagitta !== null && sagittaMax > 0 ){
                ga.y[3] = sagittaMax1 *
                    (SIGNED_FORCES ? bP.sagitta :
                    Math.abs(bP.sagitta));
            }
            sconf.SHOW_FORMULAS.forEach( (f,fix) => {
                ga.y[4+fix] /= show_force_max[fix] *
                    (SIGNED_FORCES ? forceSign : 1);
            });
        }
    }
    //=================================================
    // \\// resets graphArray
    //=================================================
}
})();
