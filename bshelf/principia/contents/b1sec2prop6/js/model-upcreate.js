(function(){
const {
        sn, $$, nsmethods, nssvg, mcurve, integral, fldo, nspaste,
        mat, has, ssF, ssD, amode, stdMod, sconf, rg, toreg, flcs,
        haz,
    } = window.b$l.atree({ stdModList : {
        model_upcreate,
}});
return;


///****************************************************
/// model scenario
/// is required; to skip define as ()=>{};
///****************************************************
function model_upcreate (){
    const rgP = rg.P;
    const {
        RC,
        R,
        curvatureChordSecondPoint,
        projectionOfCenterOnTangent,
        uu,
        rr,
        rrplus,
    } = rgP;
    const rrc = rg.S.pos;
    if( flcs['flcs--sagitta-ds'] ){
        //R = parallel-projection of Q to tangent
        var RR = mat.linesCross(
            uu, rr, //direction, start
            [rr[0]-rrc[0], rr[1]-rrc[1]], rg.Q.pos,
        );
        rg.R.pos[0] = RR[0];
        rg.R.pos[1] = RR[1];
        //T = perp. from Q to radius-vector
        const TT = mat.dropPerpendicular( rg.Q.pos, rrc, rr )
        rg.T.pos[0] = TT[0];
        rg.T.pos[1] = TT[1];
        rg.QtimeDecor.caption = 'Δt=' + (2*ssD.Dt).toFixed(5);
        rg.QtimeDecor.pos = rrplus;
    }
    if( flcs['flcs--sagitta-dt'] ){
        const rrminus = rg.rrminus.pos;
        const sagV = rgP.sagittaVector;
        rg.sagitta.pos = [sagV[0]+rr[0],sagV[1]+rr[1]];
        const chord = rg.chord =[
            rrplus[0] - rrminus[0],
            rrplus[1] - rrminus[1]
        ];
        rg.chord2 = chord[0]*chord[0]+chord[1]*chord[1];
    }
    //================================================
    // //\\ curvature circle
    //================================================
    rg.C.pos[0] = RC[0];
    rg.C.pos[1] = RC[1];
    rg.V.pos[0] = curvatureChordSecondPoint[0];
    rg.V.pos[1] = curvatureChordSecondPoint[1];
    rg.Y.pos[0] = projectionOfCenterOnTangent[0];
    rg.Y.pos[1] = projectionOfCenterOnTangent[1];
    {
        ////todom move to media or better in gshapes
        const RCmedpos = ssF.modpos2medpos( RC, );
        const RRmedpos = sconf.mod2med * rgP.R;
        var rgC = rg.curvatureCircle;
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
    // \\// curvature circle
    //================================================

    //================================================
    // //\\ decorations
    // //\\ graph
    //------------------------------------------------
    //todm mask is not automated, should be via cssClass flags
    const mask = [];
    mask[1] = //fQR
        (
            amode.subessay === 'corollary1' ||
            amode.subessay === 'corollary5' ||
            amode.subessay === 'corollary3'
        )
    //sagitta
    mask[3] = (amode.subessay === 'corollary1' ||
        amode.studystep === 'proof')
    rg.borbit.graphFW_lemma.draw_graph({
        xMin: 0,
        mask,
        printAxisXDigits : true,
    });
    //------------------------------------------------
    // \\// graph
    //------------------------------------------------

    //------------------------------------------------
    // //\\ PZ
    //------------------------------------------------
    {
        const Zpos = mat.dropLine(
        -0.6,     //q
        rg.P.pos, //A
        rg.Y.pos, //B
        );
        rg.Z.pos[0] = Zpos[0];
        rg.Z.pos[1] = Zpos[1];
    }
    //------------------------------------------------
    // \\// PZ
    // \\// decorations
    //================================================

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
})();