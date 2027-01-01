(function () {
    var { stdMod, sconf, ssD, rg, } = window.b$l.apptree({
        stdModExportList: { creates_S_slider, }, });
    return;


    //=========================================================================
    // //\\ point S slider
    //=========================================================================
    function creates_S_slider() {
        rg.S.dragPriority  = 30;
        rg.S.acceptPos = newPos => {
             if (ssD.orbitPassesThroughS) {
                 Object.assign(newPos, closestPlaceBetweenOrbitPoints(newPos));
             }
             //Update pos here, otherwise graph is rebuilt using old pos, which
             //leads to issues (eg. estimated force won't converge on actual).
             rg.S.pos[0] = newPos[0];
             rg.S.pos[1] = newPos[1];

            //does this for decorational purposes
            stdMod.rebuilds_orbit();
            //this permits an orbitrary move
            return true;
        }
    }

    //Returns the place on the circle closest to pos that's midway between
    //two orbit points; at an orbit point itself, S would make the force and
    //the speed infinite
    function closestPlaceBetweenOrbitPoints(pos) {
        const [centerX, centerY] = sconf.diagramOrigin;
        const step = sconf.delta_q_between_steps;
        const angle = Math.atan2(pos[1] - centerY, pos[0] - centerX);
        return stdMod.q2xy((Math.floor(angle / step) + 0.5) * step);
    }
    //=========================================================================
    // \\// point S slider
    //=========================================================================
})();
