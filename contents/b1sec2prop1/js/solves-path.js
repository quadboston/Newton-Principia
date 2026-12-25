// Finds the body's path as in the proof of Proposition 1: the body moves
// uniformly for a time step, then a force toward S acts "with a single but
// great impulse" and changes its velocity, and so on.
(function () {
    const {
        mat, sconf, rg,
    } = window.b$l.apptree({ ssFExportList: { solvesPath } });
    return;


    // Sets
    //   rg.solution.path       points A, B, C, ...
    //   rg.solution.speeds     velocities after A, B, C, ...
    //   rg.solution.freePath   points c, d, ...: where the body would be
    //                          instead of C, D, ... without the last impulse
    //   rg.solution.impulses   changes of the velocity at B, C, ...
    //   rg.solution.forceTips  ends of the lines which show the forces at
    //                          B, C, ...: displacements during a time step
    function solvesPath() {
        const timeStep = rg.dtSlider.value;
        const pointsCount = Math.floor(sconf.timeRange / timeStep);
        const moves = (point, velocity) => mat.addV(point, mat.scaleV(timeStep, velocity));

        const path = [rg.A.pos];
        const speeds = [rg.linkVelocity.value || rg.startVelocity.value];
        const freePath = [];
        const impulses = [];
        const forceTips = [];
        for (let ix = 1; ix < pointsCount; ix++) {
            const point = moves(path[ix - 1], speeds[ix - 1]);
            if (ix > 1) freePath.push(moves(path[ix - 1], speeds[ix - 2]));

            // the points after F follow the law of F
            const forceLaw = rg.forceLaws[Math.min(ix, 5) - 1];
            const impulse = mat.scaleV(2 * timeStep, forceAt(point, forceLaw));
            path.push(point);
            impulses.push(impulse);
            forceTips.push(moves(point, impulse));
            speeds.push(mat.addV(speeds[ix - 1], impulse));
        }
        rg.solution = { path, speeds, freePath, impulses, forceTips };
    }

    // the force toward S; if the constant is negative, away from S
    function forceAt(point, { power, constant }) {
        const { abs: distance, unitVec } = mat.unitVector(mat.subV(rg.S.pos, point));
        return mat.scaleV(constant * Math.pow(distance, power), unitVec);
    }
})();
