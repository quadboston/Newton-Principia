(function () {
    const mat     = window.b$l.sn('mat');

    mat.degToRad = degToRad;
    mat.radToDeg = radToDeg;
    mat.pos2angle = pos2angle;
    return;


    //converts angle from degrees to radians
    function degToRad(angle) {
        return angle / 180 * Math.PI;
    }


    //converts angle from radians to degrees
    function radToDeg(angle) {
        return angle * 180 / Math.PI;
    }


    ///returns andgle from interval [0,2PI),
    ///converts atan2 from interval [-PI,PI] to interval [0,2PI),
    ///when atan2 < 0 returns angle from [0,2PI).
    function pos2angle(pos) {
        let t = Math.atan2(pos[1], pos[0]);
        if (t < 0) {
            t = 2*Math.PI + t;
        }
        return t;
    }
})();
