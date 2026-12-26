// Draws SVG shapes. The functions of nssvg take { svgel, parent, ... }: they
// update the element svgel, or create it in parent if svgel is missing, and
// return the element. "Pivots" are the points [x, y] of a polyline, in the units
// of the svg.
(function () {
    const ns = window.b$l;
    const { $$, sn } = ns;
    const mat = sn('mat');
    //functions of the lemma, which are added after this file runs
    const ssF = sn('ssFunctions', sn('ss', sn('fapp')));
    //far outside of the diagram
    const MAX_COORDINATE = 1e13;

    Object.assign(sn('svg'), {
        createsOrUpdates,
        polyline,
        updatePolyline,
        modelPolyline,
        ellipseSector,
        curve,
        printText,
    });
    return;


    //  type: SVG tag; required to create the element
    //  style: { CSS property: value, ... }
    //  rgX: optional; an object to store a new element in, as rgX.svgel and,
    //      in a $$ chain, as rgX.svgel$
    //  text: the job of printText()
    //  attributes: the other arguments; those without a value are skipped
    function createsOrUpdates({ svgel, parent, type, style, rgX, text, ...attributes }) {
        if (!svgel) {
            svgel = document.createElementNS(ns.svgNS, type);
            if (rgX) {
                rgX.svgel = svgel;
                rgX.svgel$ = $$.wrap(svgel);
            }
        }
        if (parent && !svgel.parentNode) {
            parent.appendChild(svgel);
        }
        Object.assign(svgel.style, style);
        ns.eachprop(attributes, (value, name) => {
            if (!value && value !== 0) return;
            const isCircleSize = type === 'circle' && ['cx', 'cy', 'r'].includes(name);
            svgel.setAttribute(name, isCircleSize && typeof value === 'number' ?
                value.toFixed(3) : value);
        });
        return svgel;
    }


    //================================================
    // //\\ lines and curves
    //================================================
    //draws a line through arg.pivots
    function polyline(arg) {
        return createsOrUpdates({
            rgX: arg.rgX,
            svgel: arg.svgel,
            parent: arg.parent,
            type: 'polyline',
            points: arg.pivots.map(([x, y]) =>
                formatsCoordinate(x) + ',' + formatsCoordinate(y)).join(' '),
            style: arg.style,
            stroke: arg.stroke || 'rgba( 0,0,0, 1 )',
            fill: arg.fill || 'transparent',
            'stroke-width': arg['stroke-width'] || 1,
            'stroke-linecap': 'round',
        });
    }

    function formatsCoordinate(value) {
        if (Math.abs(value) > MAX_COORDINATE) {
            value = MAX_COORDINATE;
        }
        //removes trailing zeros
        return value.toFixed(3).replace(/(\d)0+$/, '$1');
    }

    //moves an existing polyline; quicker than polyline()
    function updatePolyline({ pivots, svgel, strokeWidth }) {
        svgel.setAttribute('points', pivots.map(([x, y]) =>
            x.toFixed(2) + ',' + y.toFixed(2)).join(' '));
        if (strokeWidth) {
            svgel.setAttribute('stroke-width', strokeWidth);
        }
    }

    //like polyline(), but takes arg.points, which are in the model's units;
    //sets arg.pivots
    function modelPolyline(arg, isClosed) {
        arg.pivots = arg.points.map(point => ssF.modelToMedia(point));
        if (isClosed) {
            arg.pivots.push(arg.pivots[0]);
        }
        return polyline(arg);
    }

    //Draws a sector of the ellipse x = x0 + a cos(t), y = y0 + b sin(t), from
    //t = t0 to t = t1. Sets arg.pivots.
    function ellipseSector(arg) {
        const { stepsCount, a, b, x0, y0, t0, t1 } = arg;
        const step = (t1 - t0) / stepsCount;
        const center = [x0, y0];
        const pivots = arg.pivots = [center];
        for (let ii = 0; ii <= stepsCount; ii++) {
            const { x, y } = mat.pointOnEllipse({ t: step * ii, a, b, x0, y0, t0 });
            pivots.push([x, y]);
        }
        pivots.push(center);
        return polyline(arg);
    }

    //Draws the curve of a function. Sets arg.pivots.
    //  curve: function of the parameter t; returns [x, y] or { x, y }
    //  start, step, stepsCount: the values of t are start, start + step, ...
    //  addToStepCount: optional; number of steps after the last one
    //  dontClose: if falsy, a line joins the curve's ends
    function curve(arg) {
        const { start, step, stepsCount, addToStepCount = 0, dontClose } = arg;
        const pivots = arg.pivots = [];
        for (let ii = 0; ii < stepsCount + addToStepCount; ii++) {
            const point = arg.curve(start + step * ii);
            pivots.push(Array.isArray(point) ? point : [point.x, point.y]);
        }
        if (!dontClose) {
            pivots.push(pivots[0]);
        }
        return polyline(arg);
    }
    //================================================
    // \\// lines and curves
    //================================================


    //x and y are the text's left end and baseline, unless its style differs
    function printText(arg) {
        const svgel = createsOrUpdates({ ...arg, type: 'text' });
        if (arg.text) {
            svgel.textContent = arg.text;
        }
        return svgel;
    }
})();
