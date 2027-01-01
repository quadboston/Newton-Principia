// Settings of Proposition 15: two bodies move around the same center S.
//
// In the theorem and its proof, the orbits are an outer ellipse, which the
// reader changes, and an inner one, which stays. In the corollary, they are the
// outer ellipse and the circle around S whose diameter equals the ellipse's
// major axis. The proof adds the minor axes, the latera recta and the
// rectangles contained by the axes.
//
// Colors: bodyColor is for the outer ellipse and its body, and body2Color for
// the orbit it's compared with. The other things of the theorem have givenColor,
// and what the proof and the corollary add has proofColor or corollaryColor.
//
// The points of the diagram, of which only S shows its letter; in the table,
// A, B and L are the lengths of the major axis, minor axis and latus rectum:
//   A, nearEnd              ends of the outer ellipse's major axis
//   B, lowerEnd             ends of its minor axis
//   L, lowerL               ends of its latus rectum, which goes through S
//   innerFar, innerNear     ends of the inner ellipse's axes and latus rectum:
//   innerB, innerLowerEnd     major,
//   innerL, innerLowerL       minor, latus rectum
//   circleEnd               end of the circle's diameter which starts at B
//   outerBody, innerBody, circleBody
(function () {
    const {
        sn, sconf, fconf, ssF, topicColors_repo, originalPoints,
    } = window.b$l.apptree({ ssFExportList: { init_conf } });
    sn('linesArray', sconf, []);
    const IN_THEOREM_AND_PROOF = 'logic_phase--claim logic_phase--proof';
    const IN_PROOF = 'logic_phase--proof';
    const IN_COROLLARY = 'logic_phase--corollary';
    return;


    // called by app-main.js when the page loads
    function init_conf() {
        setPicture();
        setLook();
        setModel();
        placeSliders();
        sconf.topicColors_elected = chooseTopicColors();
        configurePoints();
        configureLines();
        ssF.setDragHandlers();
    }


    // The size of the diagram and the place of S in it, in pixels.
    // There is no diagram in the book.
    function setPicture() {
        // wide enough to have the outer ellipse in the middle at the start
        sconf.pictureWidth = 1004;
        sconf.pictureHeight = 700;
        sconf.modorInPicX = 320;
        sconf.modorInPicY = 352;
        // pixels per unit of the model
        sconf.mod2inn_scale = 76;
    }

    function setLook() {
        // how near to a handle the pointer can start to drag it
        fconf.DRAGGER_TOLERANCE = 15;
        fconf.LETTER_FONT_SIZE_PER_1000 = 28;
        sconf.pointDecoration.r = 5;
        sconf.default_tp_stroke_width = 8;
        // the slider's caption, about as large on the screen as in Prop 1
        sconf.GENERIC_SLIDERS_FONT_SIZE = 20;
        sconf.SLIDER_TEXT_POZ_Y_FACTOR = 1.15;
    }

    // The inner ellipse gives the units: its major axis and its period are 1.
    // So one unit of the model, which the positions are in, is half an axis.
    function setModel() {
        Object.assign(sconf, {
            innerAxis: 1,
            innerEccentricity: 0.3,
            // the direction of its major axis, which keeps it off the outer one
            innerTilt: 50 / 180 * Math.PI,

            outerAxisAtStart: 4,
            minOuterAxis: 1.5,
            maxOuterAxis: 4.1,
            eccentricityAtStart: 0.6,
            maxEccentricity: 0.998,

            timeAtStart: 2.3,
        });
    }

    // from the left end to the right end of the outer ellipse at the start
    function placeSliders() {
        const axis = sconf.outerAxisAtStart * sconf.mod2inn_scale;
        const leftEnd = sconf.modorInPicX - axis * (1 - sconf.eccentricityAtStart);
        sconf.SLIDERS_OFFSET_X = leftEnd / sconf.pictureWidth;
        sconf.SLIDERS_LENGTH_X = 2 * axis / sconf.pictureWidth;
    }


    // [red, green, blue, opacity, highlighted opacity]
    // The rectangles and the latera recta show only while the text about them
    // is highlighted.
    function chooseTopicColors() {
        const {
            bodyColor, body2Color, sunColor, infoColor,
            givenColor, proofColor, corollaryColor,
        } = topicColors_repo;
        const colored = ([red, green, blue], opacity = 1, highlighted = 1) => [
            red, green, blue, opacity, highlighted,
        ];
        return {
            S: colored(sunColor),
            time: colored(infoColor),

            outerOrbit: colored(bodyColor),
            outerPeriod: colored(bodyColor),
            outerBody: colored(bodyColor),
            innerOrbit: colored(body2Color),
            innerPeriod: colored(body2Color),
            innerBody: colored(body2Color),
            circle: colored(body2Color),
            circlePeriod: colored(body2Color),
            circleBody: colored(body2Color),

            outerAxis: colored(givenColor),
            innerAxis: colored(givenColor),
            A: colored(givenColor),
            B: colored(givenColor),

            outerMinor: colored(proofColor),
            innerMinor: colored(proofColor),
            outerRectangle: colored(proofColor, 0, 0.35),
            innerRectangle: colored(proofColor, 0, 0.35),
            outerFromAxis: colored(proofColor),
            innerFromAxis: colored(proofColor),
            outerFromPeriod: colored(proofColor),
            innerFromPeriod: colored(proofColor),
            outerLatus: colored(infoColor, 0),
            innerLatus: colored(infoColor, 0),

            circleDiameter: colored(corollaryColor),
        };
    }


    // later points are drawn on top of earlier ones
    function configurePoints() {
        const hidden = { doPaintPname: false, undisplayAlways: true };
        const body = { doPaintPname: false };
        Object.assign(originalPoints, {
            nearEnd: { ...hidden },
            lowerEnd: { ...hidden },
            L: { ...hidden },
            lowerL: { ...hidden },
            innerNear: { ...hidden },
            innerFar: { ...hidden },
            innerB: { ...hidden },
            innerLowerEnd: { ...hidden },
            innerL: { ...hidden },
            innerLowerL: { ...hidden },
            circleEnd: { ...hidden },
            S: { letterAngle: -70 },
            outerBody: { ...body },
            innerBody: { ...body, cssClass: IN_THEOREM_AND_PROOF },
            circleBody: { ...body, cssClass: IN_COROLLARY },
            A: { doPaintPname: false, draggableX: true },
            B: { doPaintPname: false, draggableX: true, draggableY: true },
        });
    }

    // Later lines are drawn on top of earlier ones. All are thinner than the
    // orbits, whose width is 2, so that the orbits stand out.
    function configureLines() {
        const thin = { 'stroke-width': 1.5 };
        const ofProof = { ...thin, cssClass: IN_PROOF };
        sconf.linesArray.push(
            { outerMinor: { ...ofProof, pivotNames: ['lowerEnd', 'B'] } },
            { outerLatus: { ...ofProof, pivotNames: ['lowerL', 'L'] } },
            { innerMinor: { ...ofProof, pivotNames: ['innerLowerEnd', 'innerB'] } },
            { innerLatus: { ...ofProof, pivotNames: ['innerLowerL', 'innerL'] } },
            { circleDiameter: {
                ...thin, pivotNames: ['circleEnd', 'B'], cssClass: IN_COROLLARY,
            } },
            { outerAxis: { ...thin, pivotNames: ['nearEnd', 'A'] } },
            { innerAxis: {
                ...thin,
                pivotNames: ['innerNear', 'innerFar'],
                cssClass: IN_THEOREM_AND_PROOF,
            } },
        );
    }
})();
