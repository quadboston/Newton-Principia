(function(){
const { sn, mcurve, stdMod, rg, sconf,
      } = window.b$l.atree({ stdModList: {
        makesGraphArray_8_drawsPlots,
        P2gix,
}});
const graphArray = sn( 'graphArray', stdMod, [] );
return;


function makesGraphArray_8_drawsPlots( bodyq2pos ){
    var xStart   = 0.;
    var xEnd     = sconf.curve.curveParFiMax;
    var rrc      = rg.S.pos;
    var forceGraphArray = [];
    var qPOINTS = 400;
    for (var forceArrayIx = 0; forceArrayIx<=qPOINTS; forceArrayIx++ )
    {
        var q = xStart + forceArrayIx * ( xEnd - xStart ) / qPOINTS;
        var {
            rr,
            r, //from chosen rrc
            r2,
            R,
            sinOmega, //for Kepler's motion, f = 1/R vₜ² / sin(w)
            Mu,
        } = mcurve.planeCurveDerivatives(
            bodyq2pos,
            q,
            rrc,
        );
        sinOmega = Math.max( 1e-100, sinOmega );
        // Kepler's motion: rvₜcos(w) = M
        // f = M²/(Rr²cos³(w))
        var sinOmega2 = sinOmega*sinOmega;

        //M is excluded in following lines:
        var comparLaw = 1/r2;
        var unitlessForce = 1/(R*r2*sinOmega*sinOmega2);
        var forceSafe = Math.max( Math.abs( unitlessForce ), 1e-150 );

        var sectSpeedSafe = 1e-150 > Math.abs( Mu ) ?
                1e+150 : 1/Mu;
        sectSpeedSafe = Math.abs( sectSpeedSafe );

        //-----------------------------------------------------------
        // //\\ builds coefficients at maximum |force|
        //-----------------------------------------------------------
        if( forceArrayIx === 0 ) {
            var forceMax        = forceSafe;
            var comparLawMax    = comparLaw;
            var speedMax = sectSpeedSafe;
        }
        if( forceMax < forceSafe ) {
            var forceMax = forceSafe;
        }
        if( comparLawMax < comparLaw ) {
            var comparLawMax = comparLaw;
        }
        if( speedMax < sectSpeedSafe ) {
            var speedMax = sectSpeedSafe;
        }
        //-----------------------------------------------------------
        // \\// builds coefficients at maximum |force|
        //-----------------------------------------------------------

        forceGraphArray[ forceArrayIx ] = {
            x : r,
            y : [
                    unitlessForce, //actual
                    comparLaw,      //for comparision
                    //=vt=tangent speed
                    sectSpeedSafe,
            ],
        };
    }

    var arrLen = forceGraphArray.length;
    for (var forceArrayIx = 0; forceArrayIx<arrLen; forceArrayIx++ )
    {
        var far = forceGraphArray[ forceArrayIx ];
        far.y[0] = far.y[0] / forceMax;
        far.y[1] = far.y[1] / comparLawMax;
        far.y[2] = far.y[2] / speedMax;
    }
    graphArray.length = 0;
    for (let fix = 0; fix<arrLen; fix++ )
    {
        graphArray[ fix ] = forceGraphArray[ fix ];
    }
    stdMod.graphFW_lemma.draw_graph({});
}

function P2gix( pos ){
    var q = stdMod.pos2q( rg.P.pos );
    var qixMax = stdMod.graphArray.length-1;
    var qix = Math.floor(   qixMax * q / Math.PI / 2   ); //=angle Ix,
    return Math.max( 0, Math.min( qixMax, qix ) );
}
})();