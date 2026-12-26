(function () {
    const mat = window.b$l.sn('mat');
    mat.degToRad = degToRad;
    mat.radToDeg = radToDeg;
    mat.pos2angle = pos2angle;
    return;


    function degToRad(angle) {
        return angle / 180 * Math.PI;
    }


    function radToDeg(angle) {
        return angle * 180 / Math.PI;
    }


    //angle of the direction from the origin to pos, from 0 up to 2π,
    //counterclockwise from the x axis
    function pos2angle(pos) {
        const angle = Math.atan2(pos[1], pos[0]); //from -π to π
        return angle < 0 ? 2*Math.PI + angle : angle;
    }
})();
