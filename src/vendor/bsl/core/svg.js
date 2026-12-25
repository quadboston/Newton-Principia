(function () {
    const ns	  = window.b$l;
    const has     = ns.has;
    const haz     = ns.haz;
    const $$      = ns.$$;
    const svgNS   = ns.svgNS;
    const sn      = ns.sn;
    const nssvg   = sn('svg');
    const mat     = sn('mat');

    const fapp      = sn('fapp');
    const ss          = sn('ss', fapp);
    const ssF         = sn('ssFunctions', ss);

    ///Updates svg-shape. Svg-shape creates before update if arg.svgel
    ///is missed in arg.
    ///Optional Input:
    ///     arg.svgel - element to be updated
    ///     arg.parent
    ///     arg.type
    ///     arg.style
    ///     and other attributes in form "key"-"value"
    ///Returns new or updated svgel - svg element
    nssvg.createsOrUpdates = function (arg) {
        let svgel = haz(arg, 'svgel');
        ///protects from repeating construction
        if (!svgel) {
            svgel = document.createElementNS(svgNS, arg.type);
            ///enables freedom of attachment
            if (has(arg, 'parent')) {
                arg.parent.appendChild(svgel);
            }
            ///if registry placeholder, rgX, is provided to store svgel,
            ///then do it
            if (haz(arg, 'rgX')) {
                arg.rgX.svgel = svgel;
                arg.rgX.svgel$ = $$.wrap(svgel);
            }
        } else if (!svgel.parentNode && has(arg, 'parent')) {
            //todm perhaps this condition is non relilable:
            //parent node can exist, but be removed and svgel will be "lost"
            //as similar case happened with graph's marker line:
            arg.parent.appendChild(svgel);
        }
        Object.keys(arg).forEach(function (key) {
            //--------------------------------------
            // //\\ ignores 'parent' and 'type'
            //      properties which were used above
            //      and leaves the loop
            //--------------------------------------
            //.ignores these properties
            if (key === 'parent' || key === 'type' ||
                key === 'text' || key === 'rgX' ||
                key === 'svgel' || //bug fixed, May 5, 2021
                key === 'tpclass' //bug patch, May 5, 2021 ... todm wrong design
            ) return;
            //--------------------------------------
            // \\// ignores 'parent' and 'type'
            //--------------------------------------

            //-------------------------------------
            // //\\ sets syle properties and leaves
            //-------------------------------------
            if (key === 'style') {
                const style = arg.style;
                if (style) {
                    const stl = svgel.style;
                    Object.keys(style).forEach(function (key) {
                        stl[key] = style[key];
                    });
                }
                return;
            }
            //-------------------------------------
            // \\// sets syle properties and leaves
            //-------------------------------------

            //-------------------------------------
            // //\\ sets remaining attributes
            //-------------------------------------
            let val = arg[key];
            if (val || val === 0) {
                // //\\ adds a piece of sugar into CSS:
                //      removes excessive digits from CSS:
                //      assuming that scale of svg will be > 100px
                if (arg.type === 'circle') {
                    if ((key === 'cx' || key === 'cy' || key === 'r') &&
                        typeof val === 'number'
                    ) {
                        val = val.toFixed(3);
                    }
                }
                // \\// adds a piece of sugar into CSS
                //// val is not '' and not undefined

                svgel.setAttributeNS(null, key, val);
            }
            //-------------------------------------
            // \\// sets remaining attributes
            //-------------------------------------
        });
        return svgel;
    };


    ///Input: arg.pivots are pivot points
    nssvg.polyline = function (arg) {
        const regExp = /(\d)0+$/; //removes trailing zeros from numbers for svg
        const pivotsStr = arg.pivots.reduce(function (acc, point, ix) {
                if (acc) { acc += ' '; }

                let p1 = point[0];
                const m1 = Math.abs(p1);
                //removes exponential JS notation from svg
                if (m1 < 0.00000000000001) p1 = 0;
                if (m1 > 10000000000000) p1 = 10000000000000;
                //todm: very crude zero-remover, do fine work:
                const p1S = p1.toFixed(3).replace(regExp, rep); //'$2' );

                let p2 = point[1];
                const m2 = Math.abs(p2);
                if (m2 < 0.00000000000001) p2 = 0;
                if (m2 > 10000000000000) p2 = 10000000000000;
                const p2S = p2.toFixed(3).replace(regExp, rep); //'$2' );
                const res = p1S + ',' + p2S;
                return acc += res;
            },
            ''
        );

        ///todm
        /// 1. first paste
        /// 2. then extend like arg.XXX = arg.XXXX || ....
        ///this thing must paste arg into arg, not to manually
        ///reassign props., misleading and error prone,
        return nssvg.createsOrUpdates({
            rgX: arg.rgX,
            svgel: arg.svgel,
            parent: arg.parent,
            type: 'polyline',
            points: pivotsStr,
            style: arg.style,
            stroke: arg.stroke || 'rgba( 0,0,0, 1 )',
                //must be transparent bs stroke or fill are often exclusive

            fill: arg.fill || 'transparent',
            'stroke-width': arg['stroke-width'] || 1,
            'stroke-linecap': 'round',
        });

        function rep(match1, match2) {
            return match2;
        }
    };

    ///this sub should work slightly faster than nssvg.polyline
    nssvg.updatePolyline = function ({
        pivots,
        svgel,
        strokeWidth,
    }) {
        let pivotsStr = '';
        const len = pivots.length;
        for (let pix = 0; pix < len; pix++) {
            const point = pivots[pix];
            if (pivotsStr) {
                pivotsStr += ' ';
            }
            pivotsStr += point[0].toFixed(2) + ',' + point[1].toFixed(2);
        }
        svgel.setAttributeNS(null, 'points', pivotsStr);
        strokeWidth && svgel.setAttributeNS(null, 'stroke-width', strokeWidth);
    }


    ///input parameters are in model namespace,
    nssvg.modelPolyline = function (arg, doClose) {
        const pivots = arg.pivots = [];
        const points = arg.points;
        const len = points.length;
        for (let ii = 0; ii < len; ii++) {
            pivots.push(ssF.modelToMedia(points[ii]));
        }
        //makes branch closed:
        doClose && pivots.push(pivots[0]);
        return nssvg.polyline(arg);
    };

    ///"manually" created polyline which formes ellipse's sector,
    ///input: ellipse = (x-x0)^2/a^2 + (y-y0)^2/b^2 = 1;
    ///                 or: r = [ a*cos(t+t0) + x0, b*sin(t+t0) + y0 ];
    ///returns: svg-element;
    nssvg.ellipseSector = function (arg) {
        const {
            stepsCount,
            a,
            b,
            x0,
            y0,
            t0,                 //start angle
            t1,                 //end angle
        } = arg;
        const cpivots = arg.pivots = [];
        const step = (t1 - t0) / stepsCount;
        cpivots.push([x0, y0]);
        let xx, yy;
        for (let ii = 0; ii <= stepsCount; ii++) {
            const ell = mat.pointOnEllipse({
                t: step * ii,
                a,
                b,
                x0,
                y0,
                t0,
            });
            xx = ell.x;
            yy = ell.y;
            cpivots.push([xx, yy]);
        }
        cpivots.push([xx, yy]);
        //makes sector closed:
        //todm not good:  use arg...
        cpivots.push(cpivots[0]);
        return nssvg.polyline(arg);
    };

    ///"manually" creates polyline which formes curve,
    ///signature:           nssvg.curve({ stepsCount, step, curve:function })
    ///signature of
    ///callback "curve":    curvePar => ({x:x, y:y} or [x,y])
    ///                                 x,y are in media frame of reference
    ///
    ///autocloses unless    arg.dontClose = true,
    ///returns:             svg-element
    nssvg.curve = function (arg) {
        const {
            dontClose,

            //integer type parameter, how many add beyond "normal" last point,
            //this parameter added later to draw function graph on the end point,
            //it is similar of adding "=" in loop limit aka index <= addToStepCount,
            addToStepCount,

            stepsCount,
            start,  //of independent variable t in model space,
            step,   //of independent variable t in model space,
            curve,  //a    function( t ) : t |-> [x,y],
                    //  or function( t ) : t |-> { x:..., y:... },
                    //x,y are in media inner space ready for svg,
        } = arg;

        const stepsLim    = stepsCount + (addToStepCount || 0);
        const polyline    = arg.pivots = [];
        const notArr    = !Array.isArray(curve(start));
        let curv;
        for (let ii = 0; ii < stepsLim; ii++) {
            curv = curve(start + step * ii);
            if (notArr) {
                curv = [curv.x, curv.y];
            }
            polyline.push(curv);
        }
        polyline.push(curv); //todm why repeating last el?
        //makes curve closed:
        if (!dontClose) {
            polyline.push(polyline[0]);
        }
        return nssvg.polyline(arg);
    };

    ///====================================
    ///Creates or updates svg-text element
    ///====================================
    ///Optional Input:
    ///     arg.svgel   //creates if missed
    ///     arg.parent  //attaches to if supplied
    ///     arg.text
    ///     arg.x
    ///     arg.y
    ///     arg.style
    ///Returns: svg-element
    nssvg.printText = function (arg) {
        arg.type = 'text';
        const svgEl = nssvg.createsOrUpdates(arg);
        if (arg.text) {
            svgEl.textContent = arg.text;
        }
        return svgEl;
    }
})();
