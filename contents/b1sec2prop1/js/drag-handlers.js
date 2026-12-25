//sets slider hanlders
(function () {
const { sn, mat, sconf, rg, toreg } =
        window.b$l.apptree({ ssFExportList: { sets_A_v_forces_sliders
} });
return;


///executes one time
function sets_A_v_forces_sliders() {
    //**********************
    //initially does job which sliders do at run-time
    toreg('slider_sltime')('curtime',
            sconf.unitlessMinTime * sconf.initialTimieStep);
    toreg('speeds')('vect', [sconf.modelPoints.v0]);
    toreg('speedsAracc')('vect', [sconf.modelPoints.v0]);
    toreg('rgslid_dt')('val', sconf.initialTimieStep);
    //**********************

    //---------------------------------------------------
    //interface for B
    //---------------------------------------------------
    sn('v', rg).acceptPos = v2params;

    ///---------------------------------------------------
    ///interfaces for force hanles
    ///---------------------------------------------------
    ['B', 'C', 'D', 'E', 'F'].forEach((name, ix) => {
        const nam1 = 'VVV'+ix;
        const rgX = sn(nam1, rg);
        rgX.acceptPos =
            function (newVPos) {
                return V2forceParams(newVPos, ix);
            };
    });
    sn('A', rg).acceptPos = A2distanceToS;
}

///=============================================================
/// estimates speed direction in the first step and
/// resets speed direction;
///=============================================================
function v2params(newPos) {
    const path_Av = mat.subV(newPos, rg.A.pos);
    toreg('speeds')('vect', [path_Av]);
    toreg('speedsAracc')('vect', [path_Av]);
    return true;
}

///=============================================================
///when dragging point V, converts V pos change to force-law constant change,
///returns true which means newPos is allowed,
///=============================================================
function V2forceParams(newVPos, fix) {
    const tstep               = rg.rgslid_dt.val;
    const posB                = rg[['B', 'C', 'D', 'E', 'F'][fix]].pos;
    const posS                = rg.S.pos;
    const newBV               = mat.unitVector(mat.subV(newVPos, posB));
    const bvNorm              = newBV.unitVec;
    const newForceAbs         = newBV.abs;
    const BS                  = mat.unitVector(mat.subV(posB, posS));
    const bsNorm              = mat.scaleV(-1, BS.unitVec);

    //-------------------------------------
    // //\\ gets abs value of lawConstant A
    //-------------------------------------
    //yes, we admit here that force law can be with an arbitrary power,
    //but for simplicity, write comments here for this power = 2,
    const lawPower = rg.force.inarray[fix].lawPower;
    const r2 = Math.exp(
                -lawPower * Math.log(BS.abs)
                );
    //newForceAbs = displacement = A/r^2 * 2dt^2  => A = move * r^2 / (2dt^2)
    const dt22                = 0.5/(tstep*tstep)
    const forceAbs = newForceAbs * dt22;
    let lawConstant         = forceAbs * r2;
    //-------------------------------------
    // \\// gets abs value of lawConstant A
    //-------------------------------------

    //negative fDirection makes force repelling
    lawConstant   *= bvNorm[0]*bsNorm[0] + bvNorm[1]*bsNorm[1];

    rg.force.inarray[fix].lawConstant = lawConstant;
    return true;
}

///==============================================================
/// when dragging, changes initial distance: distance from A to S
///==============================================================
function A2distanceToS(newAPos) {
    const posS    = rg.S.pos;
    const newAS   = mat.unitVector(mat.subV(newAPos, posS));
    //A is too close to S, forbid this configuration
    return newAS.abs >= 1e-20;
}
})();
