(function(){
const {
        sn, $$, nsmethods, nspaste, nssvg, mcurve, integral, mat, has,
        fconf, ssF, sData, ssD, stdMod, amode, sconf, rg, toreg,
      } = window.b$l.atree({ stdModList: {
        model_upcreate,
}});
return;


///****************************************************
/// model scenario
/// is required; to skip define as ()=>{};
///****************************************************
function model_upcreate (){
    ssF.builds_sagitta8fQR( rg.borbit );
    const bodyq2pos = rg.borbit.bodyq2pos;
    var Porb = ssD.qix2orb[ rg.P.qix ];
    var rr0 = rg.P.pos;
    var rrc = rg.S.pos;
    var rr = rg.Q.pos.concat();
    var side = [ rr[0] - rr0[0], rr[1] - rr0[1] ];
    var {
        RC,
        R,
        uu,
        nn,
    } = Porb;
    var rgPq = Porb.q;
    var Rc = R; //curvature radius

    //================================================
    // //\\ arc, sagittae and related
    //================================================
    //R = parallel-projection of Q to tangent
    var wwR = mat.linesCross(
        uu, rr0, //direction, start
        [rr0[0]-rrc[0], rr0[1]-rrc[1]], rg.Q.pos, //direction, start
    );
    rg.R.pos[0] = wwR[0];
    rg.R.pos[1] = wwR[1];

    //T = perp. from Q to radius-vector
    var wwT = mat.dropPerpendicular( rg.Q.pos, rrc, rr0 )
    rg.T.pos[0] = wwT[0];
    rg.T.pos[1] = wwT[1];

    var Z = mat.linesCross(
        uu,
        rg.P.pos,
        [ rg.Q.pos[0]-rg.T.pos[0], rg.Q.pos[1]-rg.T.pos[1], ],
        rg.T.pos,
    );
    rg.Z.pos[0] = Z[0];
    rg.Z.pos[1] = Z[1];
    //================================================
    // \\// arc, sagittae and related
    //================================================

    //================================================
    // //\\ curvature circle
    //================================================
    rg.C.pos[0] = RC[0];
    rg.C.pos[1] = RC[1];
    var RCmedpos = ssF.modpos2medpos( RC, stdMod );
    var RRmedpos = sconf.mod2med * Rc;
    //================================================
    // \\// curvature circle
    //================================================

    //================================================
    // //\\ decorations
    //------------------------------------------------
    // //\\ graph
    //------------------------------------------------
    rg.borbit.graphFW_lemma.draw_graph({
        xMin: 0,
        yMax: 0,
    });
    //------------------------------------------------
    // \\// graph
    //------------------------------------------------

    //------------------------------------------------
    // //\\ PZminus
    //------------------------------------------------
    var wwZ = mat.dropLine(
        -0.6,
        rg.P.pos,
        null,
        null,
        uu,
    );
    rg.Zminus.pos[0] = wwZ[0];
    rg.Zminus.pos[1] = wwZ[1];
    //------------------------------------------------
    // \\// PZminus
    // \\// decorations
    //================================================

    //conjugate diameters
    nspaste( rg.G.pos, bodyq2pos( rgPq + Math.PI ) );
    nspaste( rg.D.pos, bodyq2pos( rgPq + Math.PI/2 ) );
    nspaste( rg.K.pos, bodyq2pos( rgPq + 3/2*Math.PI ) );


    //vuFV
    //v = parallel-projection of Q to tangent
    var DK = [ rg.K.pos[0]-rg.D.pos[0], rg.K.pos[1]-rg.D.pos[1] ];
    var PG = [ rg.P.pos[0]-rg.G.pos[0], rg.P.pos[1]-rg.G.pos[1] ];
    var wwR = mat.linesCross(
        DK, rg.Q.pos, //direction, start
        PG, rg.O.pos, //direction, start
    );
    rg.v.pos[0] = wwR[0];
    rg.v.pos[1] = wwR[1];

    rg.u.pos[0] = 2*rg.T.pos[0] - rg.v.pos[0];
    rg.u.pos[1] = 2*rg.T.pos[1] - rg.v.pos[1];

    //getting V
    var DCsq_PCsq = mat.unitVector( DK ).v2 / mat.unitVector( PG ).v2;
    var wwu = mat.pointPlusTVector(
        DCsq_PCsq, //t,
        rg.v.pos, //A,
        rg.G.pos, //B,
        rg.u.pos, //start, //optional
    );
    rg.VV.pos[0] = wwu[0];
    rg.VV.pos[1] = wwu[1];

    //extra points
    nspaste( rg.F.pos, mat.dropPerpendicular( rg.P.pos, rg.D.pos, rg.K.pos ) );
    nspaste( rg.A.pos, bodyq2pos( 0 ) );
    nspaste( rg.AA.pos, bodyq2pos( Math.PI ) );
    nspaste( rg.B.pos, bodyq2pos( Math.PI/2 ) );
    nspaste( rg.BB.pos, bodyq2pos( Math.PI*3/2 ) );

    //=============================================================
    // //\\ tan. cir.
    //=============================================================
    var tangentDiameterPoint = mat.linesCross(
        nn,  //direction-1
        rg.P.pos,  //start-1
        [-rg.Q.pos[1] + rg.P.pos[1],
            rg.Q.pos[0] - rg.P.pos[0],
        ], //direction-2'
        rg.Q.pos  //start-2'
    )
    rg.tCircleCenter.pos[0] = (tangentDiameterPoint[0]+rg.P.pos[0])/2;
    rg.tCircleCenter.pos[1] = (tangentDiameterPoint[1]+rg.P.pos[1])/2;
    var rgTCir = rg.curvatureCircle;
    rgTCir.tangentCircleRadiusVector = [
        rg.P.pos[0] - rg.tCircleCenter.pos[0],
        rg.P.pos[1] - rg.tCircleCenter.pos[1],
    ];
    rgTCir.tangentCircleRadius =
        mat.unitVector( rgTCir.tangentCircleRadiusVector ).abs;
    //=============================================================
    // \\// tan. cir.
    //=============================================================

    //point x
    nspaste( rg.x.pos, mat.lineSegmentsCross(
        rg.T.pos, rg.P.pos,
        rg.Q.pos, rg.v.pos,
    ));
    //point E
    nspaste( rg.E.pos, mat.lineSegmentsCross(
        rg.D.pos, rg.K.pos,
        rg.S.pos, rg.P.pos,
    ));
    //point I
    nspaste( rg.I.pos, mat.linesCross(
        mat.sm( rg.K.pos, -1, rg.D.pos ), rg.H.pos, //direction, start
        mat.sm( rg.S.pos, -1, rg.P.pos ), rg.S.pos, //direction, start
    ));
}
})();
