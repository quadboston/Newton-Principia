// Points: registers them, and draws them as svg circles with letters.
//
// Some of the properties of a registered point, rg[pname]:
//   pos              position in the model
//   medpos           position in the media (see coordinates.js)
//   unscalable       stays in place when the user zooms the diagram
//   undisplay        hides the point and its letter
//   undisplayAlways  hides the point whatever the other properties say
//   displayAlways    shows the point and its letter in spite of undisplay
// expands-conf.js fills them in from the page's settings.
(function () {
    const {
        sn, $$, haz, has, nssvg,
        sconf, sDomF, ssF, topicStyles, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            registersPoint,
            drawsPoint,
            drawsPoints,
            putDraggablePointsInFront,
        },
    });
    return;


    // Registers a point of the diagram at the model position pos.
    // The position array of an already registered point stays the same
    // array and gets the new values, since other code may share it.
    function registersPoint({ pname, pos }) {
        const point = toreg(pname)();
        point.pname = pname;
        if (haz(point, 'pos')) {
            point.pos[0] = pos[0];
            point.pos[1] = pos[1];
        } else {
            point.pos = pos;
        }
        sn('pname2point', sconf)[pname] = point.pos;
        point.medpos = ssF.modelToMedia(point.pos);
        return point;
    }


    // draws all points of the diagram, or updates them
    function drawsPoints() {
        Object.keys(sconf.pname2point).forEach(pname => {
            const point = drawsPoint(pname, sconf.pointDecoration);
            // draggable points have processMoveEvent
            if (has(point, 'processMoveEvent') || has(point, 'doWhiteKernel')) {
                drawsKernel(point);
            }
            drawsLetter(point);
        });
    }


    //==============================================
    // //\\ circle
    //==============================================
    // Draws the registered point pname, or moves it to its current position.
    // options, all optional, are used when the point is first drawn:
    //   cssClass
    //   tpclass         topic the point is highlighted with; by default, pname
    //   stroke, fill    by default, the topic's color
    //   'stroke-width'  by default, 0
    //   r               radius; the point's own initialR comes first
    function drawsPoint(pname, options = {}) {
        const point = rg[pname];
        point.medpos = haz(point, 'unscalable') ?
            ssF.modelToUnzoomedMedia(point.pos) :
            ssF.modelToMedia(point.pos);

        if (haz(point, 'svgel')) {
            point.svgel.setAttributeNS(null, 'cx', point.medpos[0]);
            point.svgel.setAttributeNS(null, 'cy', point.medpos[1]);
            point.svgel.setAttributeNS(null, 'r', point.initialR);
        } else {
            createsCircle(point, pname, options);
        }

        const isHidden = has(point, 'undisplayAlways') ?
            point.undisplayAlways :
            !haz(point, 'displayAlways') && haz(point, 'undisplay');
        point.svgel$.toggleClass('undisplay', isHidden);
        return point;
    }

    function createsCircle(point, pname, options) {
        const topicId = sDomF.toCssIdentifier(options.tpclass || pname);
        const topicColor = sDomF.getFixedColor(topicId);
        point.pname = pname;
        point.stroke = haz(point, 'stroke') || options.stroke || topicColor;
        point.fill = options.fill || topicColor;
        point.initialR = haz(point, 'initialR') ?? options.r ?? 4;

        const attributes = {
            parent: stdMod.svgScene,
            type: 'circle',
            'stroke-width': options['stroke-width'] ?? 0,
            cx: point.medpos[0],
            cy: point.medpos[1],
            r: point.initialR,
            style: haz(point, 'style'),
        };
        // a point which is itself a topic gets its colors from css
        if (!haz(topicStyles, sDomF.toCssIdentifier(pname))) {
            attributes.fill = point.fill;
            attributes.stroke = point.stroke;
        }
        point.svgel = nssvg.createsOrUpdates(attributes);
        point.svgel$ = $$.wrap(point.svgel);

        // points are opaque even if their topic is translucent
        point.svgel.style['fill-opacity'] = '1';

        const classes = [options.cssClass, haz(point, 'classmark'), 'tp-' + topicId];
        point.svgel.setAttributeNS(null, 'class', classes.filter(Boolean).join(' '));
    }

    // Draws a white disc on top of the point. As points are drawn after
    // lines, the disc also covers the ends of the lines which meet there.
    function drawsKernel(point) {
        const kernelName = point.pname + '-kernel';
        const kernel = toreg(kernelName)();
        kernel.pos = [point.pos[0], point.pos[1]];
        kernel.unscalable = haz(point, 'unscalable');
        kernel.undisplay = haz(point, 'hideD8Dpoint') || haz(point, 'undisplay');
        drawsPoint(kernelName, {
            stroke: point.pcolor,
            fill: 'white',
            r: point.initialR,
        });
    }

    // Puts the points with white discs on top of everything else in the
    // diagram. Among these, a point that can't be dragged now is below the
    // others, and where two overlap, the one that a drag moves is on top:
    // the one with the higher dragPriority, or else the one listed first in
    // stdMod.draggers; see findDragger in start-dragging.js.
    // Shapes already in the right place aren't touched.
    function putDraggablePointsInFront() {
        const draggablePoints = (haz(stdMod, 'draggers') || []).map(({ point }) => point);
        const handles = Object.keys(sconf.pname2point)
            .filter(pname => haz(rg, pname + '-kernel'))
            .map(pname => {
                const point = rg[pname];
                const kernel = rg[pname + '-kernel'];
                return {
                    shapes: [kernel.svgel, point.svgel],
                    priority: kernel.undisplay ? -1 : haz(point, 'dragPriority') || 0,
                    place: draggablePoints.indexOf(point),
                };
            })
            .sort((a, b) => b.priority - a.priority || a.place - b.place);

        // from the top down
        let shapeAbove = null;
        handles.flatMap(({ shapes }) => shapes).forEach(shape => {
            if (shape.nextSibling !== shapeAbove) {
                shape.parentNode.insertBefore(shape, shapeAbove);
            }
            shapeAbove = shape;
        });
    }
    //==============================================
    // \\// circle
    //==============================================


    //==============================================
    // //\\ letter
    //==============================================
    function drawsLetter(point) {
        if (!point.doPaintPname || point.caption === '') {
            if (haz(point, 'pnameLabelsvg')) {
                $$.wrap(point.pnameLabelsvg).addClass('undisplay');
            }
            return;
        }

        const color = point.pcolor || 'black';
        point.pnameLabelsvg = nssvg.printText({
            text: point.caption || point.pname,
            'stroke-width': 1,
            svgel: point.pnameLabelsvg,
            parent: stdMod.svgScene,
            x: (point.medpos[0] + point.letterOffsetX).toFixed() + 'px',
            y: (point.medpos[1] + point.letterOffsetY).toFixed() + 'px',
            style: {
                'font-size': point.fontSize.toFixed() + 'px',
                'line-height': '1',
                stroke: color,
                fill: color,
            },
        });

        // messages, unlike letters, show before the user
        // interacts with the diagram
        const waitsForUser = haz(rg, 'allLettersAreHidden') &&
            !haz(point, 'showsWhileLettersHidden');
        const isHidden = !haz(point, 'displayAlways') &&
            (waitsForUser || haz(point, 'undisplay'));
        $$.wrap(point.pnameLabelsvg)
            .toggleClass('undisplay', isHidden)
            .addClass(haz(point, 'classmark'))
            .addClass('tobold');
    }
    //==============================================
    // \\// letter
    //==============================================
})();
