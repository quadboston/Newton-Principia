(function(){
const {
        sn, $$, nsmethods, nssvg, mcurve, integral, fldo, nspaste,
        mat, has, ssF, ssD, amode, stdMod, sconf, rg, toreg, flcs,
        haz,
    } = window.b$l.atree({ stdModList : {
        model_upcreate,
        pos2q,
}});
return;


///****************************************************
/// model scenario
/// is required; to skip define as ()=>{};
///****************************************************
function model_upcreate (){
    const M_v0 = ssD.M_v0;
    const solvable_orbit = fldo.solvable_orbit;
    const Porb = ssD.qix2orb[ rg.P.qix ];
    const fun = rg.borbit.bodyq2pos;
    var {
        RC,
        R,
        curvatureChordSecondPoint,
        projectionOfCenterOnTangent,
        uu,
        rr,
    } = Porb;
    rg.P.q = Porb.q;
    rg.P.pos[0] = rr[0];
    rg.P.pos[1] = rr[1];
    const rr0 = rg.P.pos;
    const rrc = rg.S.pos;
    const Rc = R; //curvature radius
    if( solvable_orbit && !Porb.skipPoint ){
        const rrplus = Porb.rrplus;
        const rrminus = rg.rrminus.pos;
        rg.QtimeDecor.caption = 'Δt=' + (2*ssD.Dt).toFixed(5);
        rg.QtimeDecor.pos = Porb.rrplus;
        let sagV = Porb.sagittaVector;
        rg.sagitta.pos = [sagV[0]+rr[0],sagV[1]+rr[1]];
        const chord = rg.chord = [ rrplus[0] - rrminus[0],
                        rrplus[1] - rrminus[1], ];
        rg.chord2 = chord[0]*chord[0]+chord[1]*chord[1];
        //R = parallel-projection of Q to tangent
        var RR = mat.linesCross(
            uu, rr0, //direction, start
            [rr0[0]-rrc[0], rr0[1]-rrc[1]], rg.Q.pos,
        );
        rg.R.pos[0] = RR[0];
        rg.R.pos[1] = RR[1];
        //T = perp. from Q to radius-vector
        const TT = mat.dropPerpendicular( rg.Q.pos, rrc, rr0 )
        rg.T.pos[0] = TT[0];
        rg.T.pos[1] = TT[1];
        var Z = mat.linesCross(
            uu,
            rg.P.pos,
            [ rg.Q.pos[0]-rg.T.pos[0], rg.Q.pos[1]-rg.T.pos[1], ],
            rg.T.pos,
        );
        rg.Z.pos[0] = Z[0];
        rg.Z.pos[1] = Z[1];
    }
    //================================================
    // //\\ curvature circle
    //================================================
    rg.C.pos[0] = RC[0];
    rg.C.pos[1] = RC[1];

    //for both proof and corol:
    rg.V.pos[0] = curvatureChordSecondPoint[0];
    rg.V.pos[1] = curvatureChordSecondPoint[1];

    rg.Y.pos[0] = projectionOfCenterOnTangent[0];
    rg.Y.pos[1] = projectionOfCenterOnTangent[1];
    //------------------------------------------------
    // //\\ L
    //------------------------------------------------
    const intervalS = rg.P.qplus-rg.P.q;
    //because of angles SPQ and SLV are = intervalS:
    var tL = pos2q( rg.V.pos ) - intervalS;
    var L = fun( tL );
    rg.L.pos[0] = L[0];
    rg.L.pos[1] = L[1];
    //------------------------------------------------
    // \\// L
    // \\// curvature circle
    //================================================

    //================================================
    // //\\ decorations
    //================================================
    //Sets dynamic point A, this point is not angle reference,
    //Assigns: "A=scale,C,D,S"
    if( //amode.subessay !== 'corollary2' &&
        amode.subessay !== 'corollary3' ){
        ssF.dropLine( 'A=2,V,C' );
    }
    rg.PV.vector = mat.p1_to_p2( rg.P.pos, rg.V.pos, );
    //for graph
    rg.SP.vector = mat.p1_to_p2( rg.S.pos, rg.P.pos, );
    //R is for proof:
    rg.RL.vector = mat.p1_to_p2( rg.R.pos, rg.L.pos, );

    //------------------------------------------------
    // //\\ graph
    //------------------------------------------------
    //todm mask is not automated, should be via cssClass flags
    const mask = [];
    mask[1] = //fQR
        amode.subessay === 'solution' &&
        flcs['flcs--solvable_orbit'];
    //sagitta
    mask[3] = false;
    sconf.SHOW_FORMULAS.forEach( (f,fix) => {
        //todom 4 === hard coding, do fix;
        mask[4 + fix] = amode.aspect === 'addendum';
    });
    rg.borbit.graphFW_lemma.draw_graph({
        xMin: 0,
        mask,
        printAxisXDigits : true,
    });
    //------------------------------------------------
    // \\// graph
    // \\// decorations
    //================================================

    //------------------------------------------------
    // //\\ corollary 2,3 extras
    //------------------------------------------------
    var curveP_Rcol2 = mcurve.planeCurveDerivatives(
        fun,
        rg.P.q,
        rg.Rcol2.pos,
    );
    rg.Tcol2.pos[0] = curveP_Rcol2.curvatureChordSecondPoint[0];
    rg.Tcol2.pos[1] = curveP_Rcol2.curvatureChordSecondPoint[1];
    //------------------------------------------------------------
    // //\\ builds SG
    //------------------------------------------------------------
    var Gcol2 = mat.linesCross(
        [ rg.Rcol2.pos[0]-rg.P.pos[0], rg.Rcol2.pos[1]-rg.P.pos[1] ],
        //direction-1
        rg.S.pos,  //start-1
        uu, //direction-2'
        rg.P.pos  //start-2'
    );
    rg.Gcol2.pos[0] = Gcol2[0];
    rg.Gcol2.pos[1] = Gcol2[1];
    //------------------------------------------------------------
    // \\// builds SG
    // \\// corollary 2,3 extras
    //------------------------------------------------

    {
        ////this should be in media creator
        const RCmedpos = ssF.modpos2medpos( RC, );
        const RRmedpos = sconf.mod2med * Rc;
        const rgC = rg.curvatureCircle;
        nssvg.u({
            rgX : rgC,
            svgel   : rgC.svgel,
            parent  : stdMod.medScene,
            type    : 'circle',
            stroke  : rg.C.pcolor,
            fill    : 'transparent',
            'stroke-width' : '1',
            cx : RCmedpos[0],
            cy : RCmedpos[1],
            r : RRmedpos,
        });
        rgC.svgel$.addClass( nsmethods.stripsExtraSpace(
            'tostroke ' + rgC.cssClass ));
    }

    //================================================
    // //\\ hides/shows split points
    //      todm can? be automated? via cssClass
    //================================================
    {
        //original placeholders:
        let cpivots = rg.foldPoints.cpivots;
        let folds = ssD.foldPoints;
        let flen = folds.length;
        //ssD.pastFoldPointsLen;
        let pastlen = haz( ssD, 'pastFoldPointsLen' )||0;
        //todm for( let i=folds.length; i<flen; i++ ) {
        for( let i=0; i<pastlen; i++ ) {
            cpivots[i].rgShape.undisplay = true;
        }
        ///todm: Easter Egg
        ////otherwise, cannot display all separation points;
        ////therfore, displays nothing:
        if( flen <= cpivots.length ) {
            for( let i=0; i<flen; i++ ){
                let fp = folds[i];
                let rgShape = cpivots[i].rgShape;
                rgShape.pos = fp;
                rgShape.undisplay = false;
            };
            ssD.pastFoldPointsLen = flen;
        }
    }
    {
        ///single fold point decorations
        let nsp = rg.nonSolvableMark;
        let nsl = rg[ 'S,nonSolvableMark' ];
        let len = ssD.foldPoints.length;
        if( len ) {
            ////displays last fold point
            nsp.pos[0] = ssD.foldPoints[len-1][0];
            nsp.pos[1] = ssD.foldPoints[len-1][1];
            nsp.undisplay = false;
            nsl.undisplay = false;
        } else {
            nsp.undisplay = true;
            nsl.undisplay = true;
        }
    }
    //================================================
    // \\// hides/shows split points
    //================================================
}
///alternative: rg.P.q = (rg.P.pos[0]-startX) / (endPosX - startX);
function pos2q( newPos ){
    return mat.pos2angle([
        newPos[0] - sconf.prop7Center[0],
        newPos[1] - sconf.prop7Center[1],
    ]);
}
})();
