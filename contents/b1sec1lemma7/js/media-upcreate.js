(function () {
    var {
        ssF, ssD, rg, toreg,
    } = window.b$l.apptree({
        stdModExportList: {
            media_upcreate___part_of_medupcr_basic,
        },
    });
    return;


    //=========================================================
    // //\\ lemma custom addons
    //=========================================================
    function media_upcreate___part_of_medupcr_basic() {
        //: analytical derivative dy/dx
        var cfun = ssD.repoConf[ssD.repoConf.customFunction];

        //-------------------------------------------------
        // //\\ original arc and curve
        //-------------------------------------------------

        //must be in synch with rotation of AL
        //pointB      : rg.B,


        ssF.drawsCurve({
                //name    : will become 'arc-AB',
                fun: cfun.fun,
                pointA: rg.A,
                pointB: rg.B,

                //-----------------------------------------
                // //\\ apparently this fixes
                //-----------------------------------------
                //      arc out of synch with B
                start: rg.A.pos[0],
                step: (rg.B.unrotatedParameterX - rg.A.pos[0]) / 20,
                stepsCount: 20,
                //-----------------------------------------
                // \\// apparently this fixes
                //-----------------------------------------

                addToStepCount: 1,
        });

        ssF.drawsCurve({
                name: 'curve-AB',
                fun: cfun.fun,

                //this makes curve's beginning tail going up - not good
                //pointA      : rg.curveStart,
                //so, we truncate it, but need to draw it separately later on,
                pointA: rg.A,

                pointB: rg.curveEnd,
                addToStepCount: 1,
        });

        ///left branch of original curve is a reflection against axis y
        ssF.drawsCurve({
                name: 'left-curve-AB',
                fun: ssD.repoConf[2].fun,

                pointA: rg.A,
                pointB: rg.curveLeftEnd,
                addToStepCount: 1,
        });
        //-------------------------------------------------
        // \\// original arc and curve
        //-------------------------------------------------


        //-------------------------------------------------
        // //\\ paints magnified curve
        //-------------------------------------------------
        var magnitude = rg.magnitude.value;
        if (magnitude > 100) magnitude = rg.magnitude.value = 100; // prevents Acb from going above Ad
        //misleading notation: this is not ..._b, this is ..._B
        rg.derotated_b = toreg('derotated_b')('pos', [rg.B.unrotatedParameterX, 0])();
        ssF.drawsCurve({
                name: 'arc-Ab',
                fun: cfun.fun, //for l8, cust fun = 0 = rotated fun
                pointA: rg.A,
                pointB: rg.derotated_b,
                magnitude,
                //cssClass: 'tp-arc-Ab tp-both-curves',
                cssClass: 'tp-arc-Ab',
                addToStepCount: 1,
        });
        //-------------------------------------------------
        // \\// paints magnified curve
        //-------------------------------------------------
    }
    //=========================================================
    // \\// lemma custom addons
    //=========================================================
})();
