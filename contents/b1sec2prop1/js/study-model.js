// The model: the reader sets the start of the motion, the forces, Δt and the
// time; solves-path.js finds the path, and this file places the points on it.
//
// In the registry rg,
//   A.pos                 the body's starting point
//   startVelocity.value   its velocity there
//   linkVelocity.value    a velocity to use instead, or null; a link in the
//                         text sets it, see captured-states.js
//   forceLaws             the laws of the forces at B, C, D, E and F
//   isMovedByReader       true after the reader has dragged A, the velocity
//                         or a force; these stay when a tab opens
//   dtSlider.value        Δt, the time step
//   timeSlider.value      the time since A
//
//   stepsDone             time steps finished by this time
//   quarter               quarter of the current step, 0 to 3
//   quartersDone          stepsDone * 4 + quarter
(function () {
    const {
        nspaste, mat, fconf, sconf, amode, toreg, rg, ssF, stdMod,
    } = window.b$l.apptree({
        stdModExportList: {
            init_model_parameters,
            model_upcreate,
            setsTime,
            countsSteps,
            placesPerpendicular,
        },
    });
    return;


    // called once, when the page loads
    function init_model_parameters() {
        const timeStep = sconf.initialTimeStep;
        toreg('A')('pos', sconf.positionA);
        toreg('startVelocity')('value', mat.scaleV(1 / timeStep, sconf.vectorAB));
        toreg('linkVelocity')('value', null);
        rg.forceLaws = [0, 1, 2, 3, 4].map(() => ({
            power: sconf.lawPower,
            constant: sconf.lawConstant,
        }));
        toreg('dtSlider')('value', timeStep);
        toreg('timeSlider')('value', sconf.minTimeInSteps * timeStep);

        stdMod.createsPolygons();
        stdMod.createsSliders();
    }

    // called when anything but the time changes
    function model_upcreate() {
        setsTime(rg.timeSlider.value);
        ssF.solvesPath();
        placesPoints();
        // see draws-path.js
        rg.forcesShowEarlier = amode.userControl === 'text';
    }


    //==============================================
    // //\\ time
    //==============================================
    // the allowed time depends on Δt
    function setsTime(time) {
        rg.timeSlider.value = Math.max(
            Math.min(time, sconf.timeRange * 0.999999),
            sconf.minTimeInSteps * rg.dtSlider.value
        );
    }

    function countsSteps() {
        rg.quartersDone = Math.floor(rg.timeSlider.value * 4 / rg.dtSlider.value);
        rg.quarter = rg.quartersDone % 4;
        rg.stepsDone = (rg.quartersDone - rg.quarter) / 4;
    }
    //==============================================
    // \\// time
    //==============================================


    //==============================================
    // //\\ points
    //==============================================
    function placesPoints() {
        const { path, speeds, freePath, forceTips } = rg.solution;
        nspaste(rg.v.pos, mat.addV(speeds[0], rg.A.pos));
        ['B', 'C', 'D', 'E', 'F'].forEach((name, stepIx) => {
            nspaste(rg[name].pos, path[stepIx + 1]);
            nspaste(rg['forceTip-' + stepIx].pos, forceTips[stepIx]);
        });
        ['c', 'd', 'e', 'f'].forEach((name, stepIx) => {
            nspaste(rg[name].pos, freePath[stepIx]);
        });

        // parallelograms ABCV and DEFZ, and the middles of their diagonals
        nspaste(rg.V.pos, forceTips[0]);
        nspaste(rg.Z.pos, forceTips[3]);
        nspaste(rg.U.pos, middle(rg.B.pos, rg.V.pos));
        nspaste(rg.W.pos, middle(rg.E.pos, rg.Z.pos));

        if (fconf.sappId === 'b1sec2prop2') placesDeviatedPoints();
    }

    function middle(point1, point2) {
        return mat.scaleV(0.5, mat.addV(point1, point2));
    }

    // C′ and V′: where C and V would be if the force at B
    // also had a part perpendicular to SB
    function placesDeviatedPoints() {
        const { normal } = mat.unitAndNormal(mat.subV(rg.S.pos, rg.B.pos));
        const timeStep = rg.dtSlider.value;
        const force = mat.unitAndNormal(rg.solution.impulses[0]).abs / (2 * timeStep);
        const deviation = mat.scaleV(
            -sconf.tangentialFraction * force * timeStep, normal);
        nspaste(rg.Cprime.pos, mat.addV(rg.C.pos, deviation));
        nspaste(rg.Vprime.pos, mat.addV(rg.V.pos, deviation));
    }

    // The perpendicular SP from S to the line on which the body moved in the
    // last finished step, and T, where this step began.
    function placesPerpendicular() {
        const { path } = rg.solution;
        const endIx = Math.min(rg.stepsDone, path.length - 1);
        const start = path[endIx - 1];
        nspaste(rg.P.pos, mat.dropPerpendicular(rg.S.pos, start, path[endIx]));
        nspaste(rg.T.pos, start);
    }
    //==============================================
    // \\// points
    //==============================================
})();
