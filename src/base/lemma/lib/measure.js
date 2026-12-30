// Measures the lines of the diagram.
(function () {
    const {
        rg, toreg,
    } = window.b$l.apptree({
        ssFExportList: {
            measureLine,
        },
    });
    return;


    // Measures the line between two registered points. The line is named by
    // its points: 'AB', or 'A,d' where 'Ad' is the name of something else.
    // Sets and returns rg[lineName], with
    //   abs     length
    //   abs2    length squared
    //   angle   direction, in radians
    function measureLine(lineName) {
        const [startName, endName] =
            lineName.split(lineName.includes(',') ? ',' : '');
        const start = rg[startName].pos;
        const end = rg[endName].pos;
        const dx = end[0] - start[0];
        const dy = end[1] - start[1];
        const abs2 = dx * dx + dy * dy;
        return toreg(lineName)({
            abs: Math.sqrt(abs2),
            abs2,
            angle: Math.atan2(dy, dx),
        })();
    }
})();
