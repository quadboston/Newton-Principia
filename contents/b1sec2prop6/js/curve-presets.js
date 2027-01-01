(function () {
    var { $$, nspaste, ssD, ssF, sDomF, stdMod, sconf, rg, } = window.b$l.apptree({
        stdModExportList: {
            creates_curve_presets_selector,
            positions_curve_presets_selector,
        }, });

    //Shapes for the curve, in model units.  On page load S is at the
    //origin and A at x = 1.  Each shape starts at handle 0 on the right and
    //runs counterclockwise over S to handle 8 on the left, as the original
    //curve does, and fits inside the diagram's picture; the parabola's ends
    //are instead at the top right and the bottom left, around S.  S goes
    //where prop 7 has it in its circle, to the ellipse's center or a focus,
    //to the parabola's focus, or below the line's middle.  A shape can have
    //its own Dt0, the Dt it starts with.
    const ELLIPSE = (() => {
        const a = 0.6;
        const eccentricity = 0.5;
        const b = a * Math.sqrt(1 - eccentricity ** 2);
        const center = [0.468, 0.14];
        return {
            center,
            focus: [center[0] - a * eccentricity, center[1]],
            handles: arcHandles(center, a, b),
        };
    })();
    //opens to the right, with S low in the diagram, as in prop 13
    const PARABOLA = (() => {
        const focus = [0.42, -0.08];
        return {
            focus,
            handles: parabolaHandles(focus, 0.25, 0.66, -0.24),
        };
    })();
    //prop 7's S, from its circle's center, in radii
    const CIRCLE_S_OFFSET = [-0.555, 0.156];
    const SHAPES = {
        circle: (() => {
            const radius = 0.5;
            const center = [0.468, 0.15];
            return {
                S: [
                    center[0] + radius * CIRCLE_S_OFFSET[0],
                    center[1] + radius * CIRCLE_S_OFFSET[1],
                ],
                handles: arcHandles(center, radius, radius),
            };
        })(),
        ellipseCenter: { S: ELLIPSE.center, handles: ELLIPSE.handles, },
        ellipseFocus: { S: ELLIPSE.focus, handles: ELLIPSE.handles, },
        //sconf.Dt0 would take nearly the whole parabola
        parabola: { S: PARABOLA.focus, handles: PARABOLA.handles, Dt0: 0.1, },
        line: {
            S: [0.468, 0.1],
            handles: lineHandles([1.1, 0.55], [-0.164, 0.55]),
        },
    };
    const OPTIONS = [
        ['original', 'Original'],
        ['circle', 'Circle'],
        ['ellipseCenter', 'Ellipse, S at center'],
        ['ellipseFocus', 'Ellipse, S at focus'],
        ['parabola', 'Parabola, S at focus'],
        ['line', 'Line'],
    ];
    const SELECT_INSET_PX = 8;
    let select$ = null;
    return;


    ///dropdown in the diagram's top right corner that rearranges the curve
    ///handles into a chosen shape; "original" restores the curve and S as
    ///they are on page load
    function creates_curve_presets_selector() {
        const bezio = ssD.bezio;
        const original = {
            pivots: bezio.pivotsPos.map(pos => pos.slice()),
            S: rg.S.pos.slice(),
            MAF: ssD.MAF,
        };

        //colors and border match the page's legend tables
        select$ = $$.create('select')
            .attr('aria-label', 'Curve shape')
            .css('position', 'absolute')
            .css('top', SELECT_INSET_PX + 'px')
            .css('zIndex', '10')
            .css('fontSize', '14px')
            .css('color', 'var(--color-medium-grey)')
            .css('backgroundColor', 'white')
            .css('border', '1px solid var(--border-color)')
            .css('borderRadius', '3px')
            .to(stdMod.simScene);
        positions_curve_presets_selector();
        OPTIONS.forEach(([value, caption]) => {
            $$.create('option').attr('value', value).html(caption).to(select$);
        });
        select$.on('change', () => appliesShape(select$().value));
        //as in Firefox, picking with a mouse or finger leaves no focus
        //ring, and keyboard use shows the browser's ring; Escape, which
        //only closes the list, leaves the ring hidden
        select$.on('pointerdown', () => { select$().style.outline = 'none'; });
        select$.on('keydown', event => {
            if (event.key !== 'Escape') select$().style.outline = '';
        });
        select$.on('blur', () => { select$().style.outline = ''; });


        function appliesShape(name) {
            const shape = name === 'original' ? original : SHAPES[name];
            const pivots = shape.pivots || handlesToBezierPivots(shape.handles);
            pivots.forEach((pos, ix) => bezio.updatesPivot(pos, ix));
            nspaste(rg.S.pos, shape.S);

            //the diagram's zoom and position return to their page-load
            //values, which zooming changes by scaling about the mouse
            ssF.setToolsSlider(rg.media_scale, 1);
            sDomF.resetModelPos();

            //P starts where it does on page load, and so does Q, unless
            //the shape has its own Dt0
            rg.P.qix = Math.floor(sconf.parQ / sconf.delta_q_between_steps);
            ssD.Dt = shape.Dt0 || sconf.Dt0;
            ssD.DtChosen = ssD.Dt;

            //graph forces are divided by the new curve's largest actual
            //force, as on page load; a line needs no force, so it keeps the
            //original curve's scale
            if (name === 'line') {
                ssD.MAF = original.MAF;
                stdMod.rebuilds_orbit();
            } else {
                stdMod.rebuilds_orbit(true);
            }
            stdMod.bezierPivotsToCurvePivots();
            stdMod.model8media_upcreate();
        }
    }


    ///keeps the dropdown inside the diagram's top right corner; when the
    ///graph is on the right, the scene is wider than the diagram
    function positions_curve_presets_selector() {
        if (!select$) return;
        const right = stdMod.simSceneW - stdMod.svgSceneW + SELECT_INSET_PX;
        select$.css('right', right.toFixed() + 'px');
    }


    ///9 handles on an ellipse arc (a circle when a = b) from 45° below the
    ///x axis on the right, counterclockwise through 270°, at equal steps of
    ///the eccentric anomaly
    function arcHandles(center, a, b) {
        const handles = [];
        for (let j = 0; j <= 8; j++) {
            const angle = (-45 + j * 270 / 8) * Math.PI / 180;
            handles.push([
                center[0] + a * Math.cos(angle),
                center[1] + b * Math.sin(angle),
            ]);
        }
        return handles;
    }


    ///9 handles on a parabola that opens to the right, from yStart to yEnd
    ///at equal steps of y; vertexDistance is from the focus to the vertex
    function parabolaHandles(focus, vertexDistance, yStart, yEnd) {
        const handles = [];
        for (let j = 0; j <= 8; j++) {
            const y = yStart + (yEnd - yStart) * j / 8;
            handles.push([
                focus[0] - vertexDistance +
                    (y - focus[1]) ** 2 / (4 * vertexDistance),
                y,
            ]);
        }
        return handles;
    }


    ///9 handles at regular intervals from start to end
    function lineHandles(start, end) {
        const handles = [];
        for (let j = 0; j <= 8; j++) {
            handles.push([
                start[0] + (end[0] - start[0]) * j / 8,
                start[1] + (end[1] - start[1]) * j / 8,
            ]);
        }
        return handles;
    }


    ///Bezier pivots whose curve passes through the given handles; handle j
    ///sits at curve parameter j/n, n = handles.length - 1, as the curve
    ///pivots do; solves the Bernstein weights' linear system by Gauss-Jordan
    ///elimination with partial pivoting
    function handlesToBezierPivots(handles) {
        const n = handles.length - 1;
        const binom = [1];
        for (let i = 1; i <= n; i++) {
            binom[i] = binom[i-1] * (n - i + 1) / i;
        }
        //each row: the Bernstein weights at t = j/n, then the handle's x, y
        const rows = handles.map((handle, j) => {
            const t = j / n;
            const weights = binom.map((c, i) => c * t ** i * (1 - t) ** (n - i));
            return [...weights, handle[0], handle[1]];
        });
        for (let col = 0; col <= n; col++) {
            let best = col;
            for (let r = col + 1; r <= n; r++) {
                if (Math.abs(rows[r][col]) > Math.abs(rows[best][col])) {
                    best = r;
                }
            }
            [rows[col], rows[best]] = [rows[best], rows[col]];
            for (let r = 0; r <= n; r++) {
                if (r === col) continue;
                const factor = rows[r][col] / rows[col][col];
                for (let k = col; k <= n + 2; k++) {
                    rows[r][k] -= factor * rows[col][k];
                }
            }
        }
        return rows.map((row, i) => [row[n+1] / row[i], row[n+2] / row[i]]);
    }
})();
