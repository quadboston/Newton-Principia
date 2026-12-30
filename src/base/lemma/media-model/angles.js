// Angles: draws them as filled sectors of a circle, with captions.
(function () {
    const {
        $$, nssvg, haz,
        sconf, sDomF, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            drawsAngle,
        },
    });
    return;


    // Draws the angle from startRay to endRay, or updates it.
    // Of the two ways around the vertex, takes the shorter one.
    //   startRay, endRay  pairs of points; the angle depends on their
    //                     directions only, they needn't start at the vertex
    //   vertex            point; gives the angle its name, color and visibility
    //   diameter          of the circle, in model units
    //   caption           optional
    function drawsAngle({ startRay, endRay, vertex, diameter, caption }) {
        const name = 'rays-angle-' + vertex.pname;
        const angle = toreg(name)();
        angle.pname = name;

        // these angles are in media coordinates, so they grow clockwise
        const start = directionOfRay(startRay);
        let delta = (directionOfRay(endRay) - start + 4 * Math.PI) % (2 * Math.PI);
        if (delta >= Math.PI) {
            delta -= 2 * Math.PI;
        }
        const radius = diameter / 2 * sconf.mod2inn_scale;

        angle.svgel = nssvg.ellipseSector({
            stepsCount: 20,
            x0: vertex.medpos[0],
            y0: vertex.medpos[1],
            a: radius,
            b: radius,
            t0: start,
            t1: start + delta,
            svgel: haz(angle, 'svgel'),
            parent: stdMod.svgScene,
            fill: vertex.pcolor,
            stroke: 'transparent',
            'stroke-width': 1,
        });
        const topicClass = 'tp-' + sDomF.toCssIdentifier(vertex.pname);
        angle.svgel$ = $$.wrap(angle.svgel)
            .addClass(topicClass + ' tofill')
            .toggleClass('undisplay', haz(vertex, 'undisplay'));

        if (caption) {
            drawsCaption({
                angle, vertex, caption, topicClass, radius,
                direction: start + delta / 2,
            });
        }
        return angle;
    }

    function directionOfRay([start, end]) {
        return Math.atan2(end.medpos[1] - start.medpos[1], end.medpos[0] - start.medpos[0]);
    }

    // places the caption just outside the middle of the arc
    function drawsCaption({ angle, vertex, caption, topicClass, radius, direction }) {
        const FONT_SIZE = 20;
        const distance = radius * 1.02;
        const isAboveOrBelow = Math.abs(Math.sin(direction)) > 0.7;
        const x = vertex.medpos[0] + distance * Math.cos(direction) -
            (isAboveOrBelow ? FONT_SIZE / 2 : 0);
        const y = vertex.medpos[1] + distance * Math.sin(direction) - FONT_SIZE * 0.2;
        angle.pnameLabelsvg = nssvg.printText({
            text: caption,
            stroke: vertex.pcolor,
            'stroke-width': 1,
            svgel: haz(angle, 'pnameLabelsvg'),
            parent: stdMod.svgScene,
            x: x.toFixed() + 'px',
            y: y.toFixed() + 'px',
            style: {
                'font-size': FONT_SIZE + 'px',
                'line-height': '1',
            },
        });
        $$.wrap(angle.pnameLabelsvg)
            .toggleClass('undisplay', haz(vertex, 'undisplay'))
            .addClass('tostroke tobold tofill ' + topicClass);
    }
})();
