(function(){
const {
        sn, mcurve, amode, stdMod, rg, sconf,
    } = window.b$l.atree({ stdModList: {
        makesGraphArray_8_drawsPlots,
        P2gix,
    },
});
const graphArray = sn( 'graphArray', stdMod, [] );
return;


function makesGraphArray_8_drawsPlots( bodyq2pos ){
    var op      = sconf.orbitParameters;
    var qSTART  = op.qSTART;
    var qEND    = op.qEND;
    var rrc     = rg.S.pos;
    var forceGraphArray = [];
    var qPOINTS = 400;
    let calcs_fQR = stdMod.calcs_fQR;
    for (var forceArrayIx = 0; forceArrayIx<=qPOINTS; forceArrayIx++ )
    {
        var q = qSTART + forceArrayIx * ( qEND - qSTART ) / qPOINTS;
        let bP = mcurve.planeCurveDerivatives(
            bodyq2pos,
            q,
            rrc,
        );
        var {
            r, //from chosen rrc
        } = bP;
        bP.rrplus = bodyq2pos( q + q + op.sagittaDelta_q_instant );
        let fQR_instant_abs = bP.fQR_instant_abs =
            Math.abs( calcs_fQR( bP ));
        bP.rrplus = bodyq2pos( q + op.sagittaDelta_q );
        var fQR = Math.abs( calcs_fQR( bP ));
        //----------------------------------------
        // //\\ builds norms
        //----------------------------------------
        if( forceArrayIx === 0 ) {
            var forceMax        = fQR;
            fQR_instant_max     = fQR_instant_abs;
        }
        if( forceMax < fQR ) {
            var forceMax = fQR;
        }
        if( fQR_instant_max < fQR_instant_abs ){
            fQR_instant_max = fQR_instant_abs;
        }
        //----------------------------------------
        // \\// builds norms
        //----------------------------------------

        forceGraphArray[ forceArrayIx ] = {
            x : Math.log( r ),
            y : [
                    fQR_instant_abs,
                    fQR,
            ],
        };
    }
    var arrLen = forceGraphArray.length;
    const ga = graphArray;
    ga.length = 0;
    for (var forceArrayIx = 0; forceArrayIx<arrLen; forceArrayIx++ )
    {
        var far = forceGraphArray[ forceArrayIx ];
        far.y[0] = Math.log( far.y[0] / fQR_instant_max );
        far.y[1] = Math.log( far.y[1] / fQR_instant_max );
        //it is referenced somewhere, so we use element by element set:
        ga[forceArrayIx] = far;
    }

    //mask and draw
    const mask = [];
    mask[0] = 'force';
    mask[1] = amode.studystep === 'proof';
    stdMod.graphFW_lemma.draw_graph({
        xMin: 0,
        mask,
        printAxisXDigits : true,
    });
}

///to be used in slow code
function P2gix( pos ){
    const q = rg.P.q;
    const qixMax = stdMod.graphArray.length-1;
    const qix = Math.floor(   qixMax * (q-sconf.orbitParameters.qSTART)
                / (2*Math.PI) ); //=angle Ix,
    return Math.max( 0, Math.min( qixMax, qix ) );
}
})();