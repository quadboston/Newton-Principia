// The points, lines and polygons of the diagram. draws-path.js adds the ones
// whose number depends on Δt: the path, the triangles and the forces.
//
// Points have the names of the book. In addition, there are
//   v                         tip of the velocity at A
//   U, W                      middles of BV and EZ
//   forceTip-0 to forceTip-4  handles at the tips of the forces at B to F
//   Cprime, Vprime            C′ and V′ of Proposition 2's corollary
(function () {
    const {
        sn, fconf, sconf, ssF, toreg, stdMod, originalPoints,
    } = window.b$l.apptree({
        stdModExportList: {
            configuresPointsAndLines,
            createsPolygons,
            updatesPolygons,
        },
    });
    // the shapes which show for a range of time, see shows-shapes.js
    const decor = sn('decor', stdMod);
    const polygons = [];

    // Quarter of a time step when a point and its shapes appear:
    // the last quarter of the step in which the body gets there.
    const AT_C = 7;
    const AT_D = 11;
    const AT_E = 15;
    const AT_F = 19;
    // the lines and points of the proof go when the body leaves F
    const PROOF_ENDS = 22;
    const ALWAYS = [0, Infinity];

    // A shape with these classes shows in these tabs and corollaries only.
    const isProp2 = fconf.sappId === 'b1sec2prop2';
    const NEVER = 'logic_phase--none';
    const IN_PROOF = 'logic_phase--proof';
    const IN_PROOF_1 = isProp2 ? NEVER : 'logic_phase--proof';
    const IN_COROLLARY = 'logic_phase--corollary';
    const IN_COROLLARY_1 = isProp2 ? NEVER : 'logic_phase--corollary';
    const IN_COROLLARY_2 = isProp2 ? 'logic_phase--corollary' : NEVER;
    const IN_PROOF_OR_COROLLARY_2 = isProp2 ?
        'logic_phase--proof logic_phase--corollary' : 'logic_phase--proof';
    const IN_PROOF_OR_COROLLARY_3 = isProp2 ?
        'logic_phase--proof logic_phase--corollary' :
        'subessay--cor-3 logic_phase--proof';
    return;


    // called once, before the shared code expands the settings
    function configuresPointsAndLines() {
        sconf.topicColors_elected = stdMod.choosesTopicColors();
        configuresPoints();
        configuresLines();
        configuresPolygons();
    }


    // shows: [first, last] quarter when the shape shows
    function addsToDecor(name, shows) {
        const [showsFrom, showsUntil] = shows;
        decor[name] = toreg(name)({ showsFrom, showsUntil })();
    }


    //==============================================
    // //\\ points
    //==============================================
    // later points are drawn on top of earlier ones
    function configuresPoints() {
        const isDraggable = { draggableX: true, draggableY: true };
        const handleR = 5 * sconf.controlsScale;

        addsPoint('A', ALWAYS, { ...isDraggable });
        addsPoint('B', ALWAYS, { letterAngle: -45 });
        addsPoint('C', [AT_C, Infinity], { letterAngle: 62, letterRotRadius: 21 });
        addsPoint('D', [AT_D, Infinity], { letterAngle: 80 });
        addsPoint('E', [AT_E, Infinity], { letterAngle: 90 });
        addsPoint('F', [AT_F, Infinity], { letterAngle: 99 });

        addsPoint('S', ALWAYS, { letterAngle: -90, initialR: handleR });
        addsPoint('v', ALWAYS, { ...isDraggable, caption: '𝘷𝘦𝘭𝘰𝘤𝘪𝘵𝘺' });
        addsPoint('P', ALWAYS, { doPaintPname: false, cssClass: IN_COROLLARY_1 });
        addsPoint('T', ALWAYS, { doPaintPname: false, cssClass: IN_COROLLARY_1 });
        // ends of the lines BU and EW
        addsPoint('U', ALWAYS, { doPaintPname: false, cssClass: 'hidden' });
        addsPoint('W', ALWAYS, { doPaintPname: false, cssClass: 'hidden' });
        [0, 1, 2, 3, 4].forEach(stepIx => {
            // draws-path.js shows them together with the forces
            originalPoints['forceTip-' + stepIx] = {
                ...isDraggable,
                doPaintPname: false,
                pcolor: sconf.topicColors_elected.forceColor,
                initialR: handleR,
            };
        });

        addsPoint('c', [AT_C, PROOF_ENDS],
            { caption: '𝑐', letterAngle: 30, cssClass: IN_PROOF_OR_COROLLARY_3 });
        addsPoint('d', [AT_D, PROOF_ENDS],
            { caption: '𝑑', letterAngle: 80, cssClass: IN_PROOF_OR_COROLLARY_2 });
        addsPoint('e', [AT_E, PROOF_ENDS],
            { caption: '𝑒', letterAngle: 80, cssClass: IN_PROOF_OR_COROLLARY_2 });
        addsPoint('f', [AT_F, PROOF_ENDS],
            { caption: '𝑓', letterAngle: 90, cssClass: IN_PROOF_OR_COROLLARY_3 });

        addsPoint('V', ALWAYS,
            { letterAngle: -50, letterRotRadius: 35, cssClass: IN_COROLLARY });
        addsPoint('Z', [AT_F, Infinity], { letterAngle: -160, cssClass: IN_COROLLARY_1 });

        if (isProp2) {
            addsPoint('Cprime', [AT_C, AT_C + 3],
                { caption: 'C′', letterAngle: 66, cssClass: IN_COROLLARY });
            addsPoint('Vprime', [AT_C, AT_C + 3],
                { caption: 'V′', letterAngle: 50, cssClass: IN_COROLLARY });
        }
    }

    // expands-conf.js explains the options
    function addsPoint(name, shows, options) {
        originalPoints[name] = options;
        addsToDecor(name, shows);
    }
    //==============================================
    // \\// points
    //==============================================


    //==============================================
    // //\\ lines
    //==============================================
    // Later lines are drawn on top of earlier ones.
    // The comments with the names help to find a line.
    function configuresLines() {
        const sagitta = { cssClass: 'hover-width ' + IN_COROLLARY_1, vectorTipIx: 1 };

        addsLine('A', 'v', ALWAYS, {                                    // Av
            cssClass: 'tp-supplementColor',
            vectorTipIx: 1,
            tipFraction: 0.15,
            'stroke-width': 5,
        });

        // the path
        addsLine('A', 'B', ALWAYS);                                     // AB
        addsLine('B', 'C', [AT_C, Infinity]);                           // BC
        addsLine('C', 'D', [AT_D, Infinity]);                           // CD
        addsLine('D', 'E', [AT_E, Infinity]);                           // DE
        addsLine('E', 'F', [AT_F, Infinity]);                           // EF

        // radii to the path
        addsLine('S', 'A', [0, PROOF_ENDS], { cssClass: IN_PROOF });    // SA
        addsLine('S', 'B', [0, PROOF_ENDS], { cssClass: IN_PROOF });    // SB
        addsLine('S', 'C', [AT_C, PROOF_ENDS], { cssClass: IN_PROOF }); // SC
        addsLine('S', 'D', [AT_D, PROOF_ENDS], { cssClass: IN_PROOF }); // SD
        addsLine('S', 'E', [AT_E, PROOF_ENDS], { cssClass: IN_PROOF }); // SE
        addsLine('S', 'F', [AT_F, PROOF_ENDS], { cssClass: IN_PROOF }); // SF

        // BV extended to S, in corollary 2; shows only while its words in
        // the text are highlighted
        addsLine('B', 'S', ALWAYS,                                      // BS
            { cssClass: 'hidden tohidden subessay--cor-2' });

        // the perpendicular to the tangent, in corollary 1
        addsLine('S', 'P', ALWAYS, { cssClass: IN_COROLLARY_1 });       // SP
        addsLine('T', 'P', ALWAYS, { cssClass: IN_COROLLARY_1 });       // TP

        // radii to the body's way without the force
        addsLine('S', 'c', [AT_C, PROOF_ENDS], { cssClass: IN_PROOF_1 }); // Sc
        addsLine('S', 'd', [AT_D, PROOF_ENDS], { cssClass: IN_PROOF_1 }); // Sd
        addsLine('S', 'e', [AT_E, PROOF_ENDS], { cssClass: IN_PROOF_1 }); // Se
        addsLine('S', 'f', [AT_F, PROOF_ENDS], { cssClass: IN_PROOF_1 }); // Sf

        // this way itself, and the displacement by the force
        const freeWay2 = { cssClass: IN_PROOF_OR_COROLLARY_2 };
        const freeWay3 = { cssClass: IN_PROOF_OR_COROLLARY_3 };
        addsLine('D', 'd', [AT_D, PROOF_ENDS], freeWay2);               // Dd
        addsLine('C', 'd', [AT_D, PROOF_ENDS], freeWay2);               // Cd
        addsLine('D', 'e', [AT_E, PROOF_ENDS], freeWay2);               // De
        addsLine('E', 'e', [AT_E, PROOF_ENDS], freeWay2);               // Ee
        addsLine('B', 'c', [AT_C, PROOF_ENDS], freeWay3);               // Bc
        addsLine('C', 'c', [AT_C, PROOF_ENDS], freeWay3);               // Cc
        addsLine('E', 'f', [AT_F, PROOF_ENDS], freeWay3);               // Ef
        addsLine('F', 'f', [AT_F, PROOF_ENDS], freeWay3);               // Ff

        // sagittas, diagonals and chords of the parallelograms
        addsLine('B', 'U', ALWAYS, { ...sagitta, tipFraction: 0.2 });   // BU
        addsLine('E', 'W', ALWAYS, { ...sagitta, tipFraction: 0.4 });   // EW
        addsLine('B', 'V', [AT_C, Infinity],                            // BV
            { cssClass: 'hover-width ' + IN_COROLLARY_1 });
        addsLine('A', 'C', ALWAYS, { cssClass: IN_COROLLARY_1 });       // AC
        addsLine('D', 'F', ALWAYS, { cssClass: IN_COROLLARY_1 });       // DF

        if (isProp2) {
            const shows = [AT_C, AT_C + 3];
            const deviation = { cssClass: IN_COROLLARY_2 };
            addsLine('c', 'Cprime', shows, deviation);                  // cCprime
            addsLine('C', 'Cprime', shows, deviation);                  // CCprime
            addsLine('S', 'Cprime', shows, deviation);                  // SCprime
            addsLine('B', 'Cprime', shows,                              // BCprime
                { ...deviation, 'stroke-width': 4 });
            addsLine('V', 'Vprime', shows, deviation);                  // VVprime
            addsLine('B', 'Vprime', shows, deviation);                  // BVprime
        }
    }

    // expands-conf.js and lines.js explain the options
    function addsLine(start, end, shows, options = {}) {
        const name = start + end;
        sconf.linesArray.push({ [name]: { ...options, pivotNames: [start, end] } });
        addsToDecor(name, shows);
    }
    //==============================================
    // \\// lines
    //==============================================


    //==============================================
    // //\\ polygons
    //==============================================
    // later polygons are drawn on top of earlier ones
    function configuresPolygons() {
        // parallelograms of the forces at B and E, in corollaries 2 to 4
        const outline = 'tostroke thickable hidee ' + IN_COROLLARY_1;
        addsPolygon(['A', 'B', 'C', 'V'], [AT_C, Infinity], outline);     // ABCV
        addsPolygon(['D', 'E', 'F', 'Z'], [AT_F + 1, Infinity], outline); // DEFZ

        // triangles of the body's way without the force
        const area = `thickable tofill hidee ${IN_PROOF} ${IN_COROLLARY_2}`;
        addsPolygon(['S', 'B', 'c'], [AT_C, PROOF_ENDS], area);           // SBc
        addsPolygon(['S', 'C', 'd'], [AT_D, PROOF_ENDS], area);           // SCd
        addsPolygon(['S', 'D', 'e'], [AT_E, PROOF_ENDS], area);           // SDe
        addsPolygon(['S', 'E', 'f'], [AT_F, PROOF_ENDS], area);           // SEf

        if (isProp2) {
            addsPolygon(['S', 'B', 'Cprime'], [AT_C, AT_C + 3],           // SBCprime
                'thickable tofill hidee ' + IN_COROLLARY_2);
        }
    }

    function addsPolygon(corners, shows, cssClass) {
        polygons.push({ corners, cssClass });
        addsToDecor(corners.join(''), shows);
    }

    function createsPolygons() {
        polygons.forEach(({ corners, cssClass }) => {
            decor[corners.join('')].undisplay = true;
            ssF.drawsPolygon(corners, cssClass);
        });
    }

    function updatesPolygons() {
        polygons.forEach(({ corners }) => ssF.updatesPolygon(decor[corners.join('')]));
    }
    //==============================================
    // \\// polygons
    //==============================================
})();
