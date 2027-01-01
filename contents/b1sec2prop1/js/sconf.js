// Settings of Propositions 1 and 2, which share this code.
// Proposition 2 changes some of them in b1sec2prop2/js/sconf-addon.js.
(function () {
    const {
        sn, stdMod, fconf, sconf, ssF,
    } = window.b$l.apptree({ ssFExportList: { init_conf } });
    sn('linesArray', sconf, []);
    return;


    // called by app-main.js when the page loads
    function init_conf() {
        setsPicture();
        setsLook();
        setsModel();

        // Proposition 2 has its own captured states
        if (ssF.setsProp2Settings) {
            ssF.setsProp2Settings();
        } else {
            ssF.setsProp1CapturedStates();
        }
        stdMod.configuresPointsAndLines();
        ssF.setsDragHandlers();
    }


    // positions in the book's diagram, in its pixels
    function setsPicture() {
        sconf.mediaBgImage = '../js/img/b1s2p1t1.png';
        sconf.pictureWidth = 687;
        sconf.pictureHeight = 657;

        // the model's origin is S, the center of forces
        sconf.modorInPicX = 47;
        sconf.modorInPicY = 611;

        // the start of the motion; the unit of the model is the length of AB
        const A = [531, 613];
        const B = [582, 425];
        const AB = [B[0] - A[0], B[1] - A[1]];
        sconf.mod2inn_scale = Math.sqrt(AB[0] * AB[0] + AB[1] * AB[1]);
        // y points up in the model, and down in the picture
        sconf.vectorAB = [AB[0] / sconf.mod2inn_scale, -AB[1] / sconf.mod2inn_scale];
        sconf.positionA = [
            (A[0] - sconf.modorInPicX) / sconf.mod2inn_scale,
            -(A[1] - sconf.modorInPicY) / sconf.mod2inn_scale,
        ];
    }

    function setsLook() {
        const scale = (sconf.pictureWidth + sconf.pictureHeight) / sconf.standardSvgSize;
        sconf.controlsScale = scale;
        sconf.pointDecoration.r = Math.floor(5 * scale);
        // how near to a handle the pointer can start to drag it
        fconf.DRAGGER_TOLERANCE = 10;

        // width of the lines of class "hover-width", when their topic
        // is highlighted and otherwise
        sconf.hover_width = Math.max(10, Math.floor(7 * scale / 1.6));
        sconf.nonhover_width = 5;

        // the sliders start below S
        sconf.SLIDERS_OFFSET_X = sconf.modorInPicX / sconf.pictureWidth;
        sconf.GENERIC_SLIDER_HEIGHT_Y = 30;
        sconf.SLIDER_TEXT_POZ_Y_FACTOR = 0.7;
        sconf.default_tp_lightness = 30;
    }

    function setsModel() {
        // Δt at the start; the reader can only make it smaller
        const timeStep = 0.75;
        const stepsCount = 14;
        Object.assign(sconf, {
            initialTimeStep: timeStep,
            minTimeStep: 0.08,

            // the greatest time of the time slider
            timeRange: stepsCount * timeStep,
            // the least one, in time steps: the body is just past B
            minTimeInSteps: 1.000001,

            // the force at distance r from S is lawConstant * r^lawPower
            lawPower: -2,
            lawConstant: 1.95 / timeStep / timeStep,

            // in the corollary of Proposition 2, the part of the force at B
            // perpendicular to SB, as a fraction of the part along SB
            perpendicularFraction: 4 / 15,

            // for the text "let the number of triangles be increased"
            manyTrianglesCount: stepsCount * 2,
            manyTrianglesTimeStep: timeStep / 4,
        });
    }
})();
