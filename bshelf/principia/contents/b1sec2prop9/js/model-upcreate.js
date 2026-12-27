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
    var rr0 = rg.P.pos;
    var rrc = rg.S.pos;
    var side = [ rg.Q.pos[0] - rr0[0], rg.Q.pos[1] - rr0[1] ];
    var {
        RC,
        R,
        curvatureChordSecondPoint,
        projectionOfCenterOnTangent,
        uu,
        nn,
    } = ssD.qix2orb[ rg.P.qix ];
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
    rg.V.pos[0] = curvatureChordSecondPoint[0];
    rg.V.pos[1] = curvatureChordSecondPoint[1];
    rg.Y.pos[0] = projectionOfCenterOnTangent[0];
    rg.Y.pos[1] = projectionOfCenterOnTangent[1];

    var RCmedpos = ssF.modpos2medpos( RC, stdMod );
    var RRmedpos = sconf.mod2med * Rc;

    var curvatureCircleName = 'curvatureCircle';
    var rgCurvatureCircle = toreg( curvatureCircleName )();
    const svg_did_exists = !!rgCurvatureCircle.svgel;
    rgCurvatureCircle.svgel = nssvg.u({
        svgel   : rgCurvatureCircle.svgel,
        parent  : stdMod.medScene,
        type    : 'circle',
        stroke  : rg.C.pcolor,
        fill    : 'transparent',
        'stroke-width' : '1',
        cx : RCmedpos[0],
        cy : RCmedpos[1],
        r : RRmedpos,
    });
    if( !svg_did_exists ){
        $$.$( rgCurvatureCircle.svgel ).addClass(
            //tostroke thickable ... what is thickable
            'studystep--proof hideefw ' +
            'tostroke tp-' +
                nsmethods.rgn2snake( curvatureCircleName )
        );
    }
    //================================================
    // \\// curvature circle
    //================================================

    //================================================
    // //\\ decorations
    // //\\ graph
    //------------------------------------------------
    {
        const mask = [];
        mask[1] = amode.studystep === 'proof';
        mask[3] = amode.studystep === 'proof';
        let graphArg = {
            xMin: 0,
            mask
        }
        rg.borbit.graphFW_lemma.draw_graph( graphArg );
    }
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
}
})();