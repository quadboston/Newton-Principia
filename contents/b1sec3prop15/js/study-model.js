// The model: the reader sets the outer ellipse and the time, and this file
// finds the periods and where the bodies are.
//
// In the registry rg,
//   outerShape.axis          the outer ellipse's major axis
//   outerShape.eccentricity
//   timeSlider.value         time since both bodies were at the ends of the
//                            axes nearest to S, at most one outer period
//   orbits                   { outer, inner, circle }
//   periods                  of their bodies: { outer, inner, circle }
//
// S is the origin, and the outer ellipse's major axis is along the x axis.
(function () {
    const {
        sn, nspaste, sconf, toreg, rg, stdMod,
    } = window.b$l.apptree({
        stdModExportList: {
            init_model_parameters,
            model_upcreate,
        },
        ssFExportList: {
            pointOfOrbit,
            minorAxisOf,
            latusRectumOf,
            cornersOf,
            setDragHandlers,
        },
    });
    return;


    // called once, when the page loads
    function init_model_parameters() {
        toreg('outerShape')({
            axis: sconf.outerAxisAtStart,
            eccentricity: sconf.eccentricityAtStart,
        });
        toreg('timeSlider')('value', sconf.timeAtStart);
        stdMod.createTimeSlider();
    }

    function model_upcreate() {
        const { axis, eccentricity } = rg.outerShape;
        const outer = { axis, eccentricity, tilt: 0 };
        const inner = {
            axis: sconf.innerAxis,
            eccentricity: sconf.innerEccentricity,
            tilt: sconf.innerTilt,
        };
        const circle = { axis, eccentricity: 0, tilt: 0 };
        rg.orbits = { outer, inner, circle };
        rg.periods = {
            outer: periodOf(outer),
            inner: periodOf(inner),
            circle: periodOf(circle),
        };
        rg.timeSlider.value = clamp(rg.timeSlider.value, 0, rg.periods.outer);

        placeEnds(outer, ['nearEnd', 'A', 'lowerEnd', 'B', 'lowerL', 'L']);
        placeEnds(inner, [
            'innerNear', 'innerFar', 'innerLowerEnd', 'innerB', 'innerLowerL', 'innerL',
        ]);
        // B is on the circle: its distance from S is half the major axis
        nspaste(rg.circleEnd.pos, rg.B.pos.map(coordinate => -coordinate));
        nspaste(rg.outerBody.pos, bodyPosition(outer, rg.periods.outer));
        nspaste(rg.innerBody.pos, bodyPosition(inner, rg.periods.inner));
        nspaste(rg.circleBody.pos, bodyPosition(circle, rg.periods.circle));
    }

    // places the ends of the major axis, the minor axis and the latus rectum
    function placeEnds(orbit, [near, far, lowerEnd, upperEnd, lowerL, upperL]) {
        nspaste(rg[near].pos, pointOfOrbit(orbit, 0));
        nspaste(rg[far].pos, pointOfOrbit(orbit, Math.PI));
        nspaste(rg[lowerEnd].pos, pointOfOrbit(orbit, Math.PI / 2));
        nspaste(rg[upperEnd].pos, pointOfOrbit(orbit, -Math.PI / 2));
        // half of the latus rectum, as one unit of the model is half an axis
        nspaste(rg[lowerL].pos, turn([0, -latusRectumOf(orbit)], orbit));
        nspaste(rg[upperL].pos, turn([0, latusRectumOf(orbit)], orbit));
    }

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }


    //==============================================
    // //\\ parts of the ellipse
    //==============================================
    function minorAxisOf({ axis, eccentricity }) {
        return axis * Math.sqrt(1 - eccentricity * eccentricity);
    }

    // the width of the ellipse at S
    function latusRectumOf({ axis, eccentricity }) {
        return axis * (1 - eccentricity * eccentricity);
    }

    // the corners of the rectangle contained by the axes, around the ellipse
    function cornersOf(orbit) {
        const { axis, eccentricity } = orbit;
        const near = axis * (eccentricity - 1);
        const far = axis * (eccentricity + 1);
        const halfHeight = minorAxisOf(orbit);
        return [
            [near, -halfHeight], [far, -halfHeight], [far, halfHeight], [near, halfHeight],
        ].map(corner => turn(corner, orbit));
    }

    // Turns a point of an orbit with its major axis along the x axis around S,
    // to where it is in the tilted orbit.
    function turn([x, y], { tilt }) {
        const cosine = Math.cos(tilt);
        const sine = Math.sin(tilt);
        return [x * cosine - y * sine, x * sine + y * cosine];
    }
    //==============================================
    // \\// parts of the ellipse
    //==============================================


    //==============================================
    // //\\ motion
    //==============================================
    // An orbit is { axis, eccentricity, tilt }. S is the focus nearest to where
    // the body starts.
    //
    // angle: the eccentric anomaly, seen from the center of the ellipse. It
    // starts at the end of the axis nearest to S and goes counterclockwise.
    function pointOfOrbit(orbit, angle) {
        return turn([
            orbit.axis * (orbit.eccentricity - Math.cos(angle)),
            -minorAxisOf(orbit) * Math.sin(angle),
        ], orbit);
    }

    // The speed at the end of the axis nearest to S follows from the
    // inverse-square force. It gives the rate at which the radius sweeps out
    // the area (Prop. 1), and with it the time for the whole ellipse.
    function periodOf(orbit) {
        const { axis, eccentricity } = orbit;
        // makes the period of the inner ellipse 1
        const forceConstant = 4 * Math.PI * Math.PI;
        const nearDistance = axis * (1 - eccentricity);
        const speed = Math.sqrt(forceConstant * (1 + eccentricity) / nearDistance);
        const arealRate = nearDistance * speed / 2;
        return Math.PI * axis * minorAxisOf(orbit) / arealRate;
    }

    function bodyPosition(orbit, period) {
        const turns = rg.timeSlider.value / period;
        return pointOfOrbit(orbit, angleAfter(turns % 1, orbit.eccentricity));
    }

    // Finds the angle at which the radius from S has swept out the given part
    // of the ellipse, by solving Kepler's equation
    //     angle - eccentricity * sin(angle) = 2π * part
    // with Newton's method.
    function angleAfter(part, eccentricity) {
        let angle = Math.PI;
        for (let step = 0; step < 20; step++) {
            const excess = angle - eccentricity * Math.sin(angle) - 2 * Math.PI * part;
            angle -= excess / (1 - eccentricity * Math.cos(angle));
        }
        return angle;
    }
    //==============================================
    // \\// motion
    //==============================================


    //==============================================
    // //\\ what changes when the reader drags A or B
    //      model_upcreate places the points afterwards
    //==============================================
    function setDragHandlers() {
        sn('A', rg).acceptPos = acceptFarEnd;
        sn('B', rg).acceptPos = acceptMinorEnd;
    }

    // changes the length of the ellipse and keeps its shape
    function acceptFarEnd([x]) {
        const { minOuterAxis, maxOuterAxis } = sconf;
        const { eccentricity } = rg.outerShape;
        rg.outerShape.axis = clamp(x / (1 + eccentricity), minOuterAxis, maxOuterAxis);
        return true;
    }

    // Changes the shape of the ellipse and keeps its length. B is always half
    // the major axis away from S, so only its direction from S counts.
    function acceptMinorEnd([x, y]) {
        const distance = Math.hypot(x, y);
        if (distance < 1e-9) return false;
        // B stays above the axis
        const cosine = y > 0 ? x / distance : Math.sign(x);
        rg.outerShape.eccentricity = clamp(cosine, 0, sconf.maxEccentricity);
        return true;
    }
    //==============================================
    // \\// what changes when the reader drags A or B
    //==============================================
})();
