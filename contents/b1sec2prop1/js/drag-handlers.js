//sets slider hanlders
(function () {
const { sn, mat, sconf, rg, toreg } =
        window.b$l.apptree({ ssFExportList: { setsDragHandlers
} });
return;


///executes one time
function setsDragHandlers() {
    //**********************
    //initially does job which sliders do at run-time
    toreg('timeSlider')('value',
            sconf.minTimeInSteps * sconf.initialTimeStep);
    toreg('speeds')('vect', [sconf.modelPoints.v0]);
    toreg('speedsPrime')('vect', [sconf.modelPoints.v0]);
    toreg('dtSlider')('value', sconf.initialTimeStep);
    //**********************

    //---------------------------------------------------
    //interface for B
    //---------------------------------------------------
    sn('v', rg).acceptPos = acceptsVelocity;

    ///---------------------------------------------------
    ///interfaces for force hanles
    ///---------------------------------------------------
    ['B', 'C', 'D', 'E', 'F'].forEach((name, ix) => {
        const nam1 = 'forceTip-'+ix;
        const rgX = sn(nam1, rg);
        rgX.acceptPos =
            function (newVPos) {
                return acceptsForceTip(newVPos, ix);
            };
    });
    sn('A', rg).acceptPos = acceptsStartingPoint;
}

///=============================================================
/// estimates speed direction in the first step and
/// resets speed direction;
///=============================================================
function acceptsVelocity(newPos) {
    const path_Av = mat.subV(newPos, rg.A.pos);
    toreg('speeds')('vect', [path_Av]);
    toreg('speedsPrime')('vect', [path_Av]);
    return true;
}

///=============================================================
///when dragging point V, converts V pos change to force-law constant change,
///returns true which means newPos is allowed,
///=============================================================
function acceptsForceTip(newVPos, fix) {
    const tstep               = rg.dtSlider.value;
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
    const lawPower = rg.forceLaws[fix].lawPower;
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

    rg.forceLaws[fix].lawConstant = lawConstant;
    return true;
}

///==============================================================
/// when dragging, changes initial distance: distance from A to S
///==============================================================
function acceptsStartingPoint(newAPos) {
    const posS    = rg.S.pos;
    const newAS   = mat.unitVector(mat.subV(newAPos, posS));
    //A is too close to S, forbid this configuration
    return newAS.abs >= 1e-20;
}
})();
