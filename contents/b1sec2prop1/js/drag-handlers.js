// What changes in the model when the reader drags A, the velocity v or a force.
// The shared code calls the point's acceptPos with the new position. If this
// returns true, the point goes there and the model is calculated again.
(function () {
    const {
        sn, mat, rg,
    } = window.b$l.apptree({ ssFExportList: { setsDragHandlers } });
    return;


    function setsDragHandlers() {
        sn('A', rg).acceptPos = acceptsStartingPoint;
        sn('v', rg).acceptPos = acceptsVelocity;
        ['B', 'C', 'D', 'E', 'F'].forEach((name, stepIx) => {
            sn('forceTip-' + stepIx, rg).acceptPos =
                newPos => acceptsForceTip(newPos, rg[name].pos, rg.forceLaws[stepIx]);
        });
    }

    // the force has no direction if the body is at S
    function acceptsStartingPoint(newPos) {
        if (mat.unitVector(mat.subV(newPos, rg.S.pos)).abs < 1e-20) return false;
        rg.isMovedByReader = true;
        return true;
    }

    function acceptsVelocity(newPos) {
        rg.startVelocity.value = mat.subV(newPos, rg.A.pos);
        rg.linkVelocity.value = null;
        rg.isMovedByReader = true;
        return true;
    }

    // Finds the constant of the force law which brings the tip of the force
    // to newPos. If newPos isn't on the line to S, its projection counts;
    // on the far side of the body, the force becomes repelling.
    function acceptsForceTip(newPos, bodyPos, forceLaw) {
        const { abs: distance, unitVec: towardS } =
            mat.unitVector(mat.subV(rg.S.pos, bodyPos));
        const displacement = mat.scalarProduct(mat.subV(newPos, bodyPos), towardS);
        // solves-path.js: displacement = 2 * force * Δt^2
        const timeStep = rg.dtSlider.value;
        const force = displacement / (2 * timeStep * timeStep);
        forceLaw.constant = force / Math.pow(distance, forceLaw.power);
        rg.isMovedByReader = true;
        return true;
    }
})();
