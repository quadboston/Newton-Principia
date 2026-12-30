(function () {
    var {
        rg, toreg,
    } = window.b$l.apptree({
        ssFExportList: {
            line2abs,
            linePoints2abs,
            gets_orbit_closest_point,
        },
    });
    return;


    ///input:       lineName aka 'AB'
    ///acts:        takes rg-points aka rg.A and rg.B
    ///             and adds to line segment AB values .. ..
    ///returns      .. .. abs, abs2, dx, dy,
    ///             angle = Math.atan2( dy, dx );
    ///todm         reduce this to "linePoints2abs"
    function line2abs(lineName) {
        var splitToken = lineName.indexOf(',') > -1 ? ',' : '';
        var points = lineName.split(splitToken);
        var AB = toreg(lineName)();
        var A = rg[points[0]].pos;
        var B = rg[points[1]].pos;
        var dx = B[0]-A[0];
        var dy = B[1]-A[1];
        var d2 = dx*dx + dy*dy;
        var d = Math.sqrt(d2);
        AB.abs = d;
        AB.abs2 = d2;
        AB.x = dx;
        AB.y = dy;
        AB.angle = Math.atan2(dy, dx);
        return AB;
    }

    // returns object describing the line between the points given as params
    function linePoints2abs(
        posA, // [ x, y ]
        posB, // [ x, y ]
    ) {
        var AB = {};
        var dx = posB[0]-posA[0];
        var dy = posB[1]-posA[1];
        var d2 = dx*dx + dy*dy;
        var d = Math.sqrt(d2);
        AB.abs = d;
        AB.abs2 = d2;
        AB.x = dx;
        AB.y = dy;
        AB.angle = Math.atan2(dy, dx);
        return AB;
    }

    function gets_orbit_closest_point(
        r, //distance to which point
        orbitPoints
    ) {
        const SEARCH_POINTS = 1000;
        const len = orbitPoints.length;
        const STEP = Math.max(1, Math.floor(len / SEARCH_POINTS));
        const point = orbitPoints[0];
        const x = r[0]-point[0];
        const y = r[1]-point[1];
        let min = x*x + y*y;
        let qix_min = null;
        for (let qix = STEP; qix < len; qix += STEP) {
            const point = orbitPoints[qix];
            const x = r[0]-point[0];
            const y = r[1]-point[1];
            const d2 = x*x + y*y;
            if (qix_min === null || min > d2) {
                min = d2;
                qix_min = qix;
            }
        }
        return qix_min;
    }
})();
