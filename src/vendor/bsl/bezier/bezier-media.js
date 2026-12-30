(function () {
    var {
        bezier,
        nssvg,
    } = window.b$l.nstree();
    bezier.mediafy = mediafy;
    return;


    ///==============================================================
    ///does paint bezier curve and optionally its pivots
    ///==============================================================
    ///API
    /*
        rgX             //example of parent rack
          .pegDragRack  //example of parent rack

            .mediael //returned API with properties on following strings

               .paintedCurve = svgel
               .pivotPoints[ pix ] = { ix: , medpos: , svgel: }

    */
    function mediafy({
        parentSVG,
        pivots,

        //:optional args for data and styles
        paintPivots, //appar logicall array of flags to show/hide pivots

        bcurve,
        mediael, //framwork container to be returned
    }) {
        bcurve      = bcurve || {};
        mediael     = mediael || {};
        //:local
        var plen    = pivots.length;


        //--------------------------------------------------------
        // //\\ paints bezier curve
        //--------------------------------------------------------
        if (bcurve) {
            if (plen === 3) {
                var bcontr = 'Q'; //Quadratic Bezier curve
            } else {
                var bcontr = 'C'; //Cubic Bezier curve
            }
            var bezierStr = pivots.reduce(function (acc, point) {
                    if (acc) {
                        //// adds 2 points for Quadratic B. curve and
                        //// 3 points for cubic
                        acc += ' ' + point[0] + ' ' + point[1];
                    } else {
                        ////begins full control string by adding control "M" and
                        ////then adds first point for C or Q curves and
                        ////Bezier contro letter after them:
                       acc = 'M' + point[0] + ' ' + point[1] + ' ' + bcontr;
                    }
                    return acc;
                },
                ''
            );
            mediael.paintedCurve = nssvg.createsOrUpdates({
                svgel: mediael.paintedCurve,
                parent: parentSVG,
                type: 'path',
                fill: bcurve.fill || 'transparent',
                stroke: bcurve.stroke || 'rgba( 0,255,0, 1 )',
                'stroke-width': bcurve['stroke-width'] || 3,
                d: '' + bezierStr
            });
        }
        //--------------------------------------------------------
        // \\// paints paints bezier curve
        //--------------------------------------------------------


        if (paintPivots) {
            mediael.pivotPoints = mediael.pivotPoints || [];
            paintPivots.topaint.forEach(function (topaint, pix) {
                if (!topaint) return;
                var point = pivots[pix];
                //--------------------------------------------------------
                // //\\ paints pivot of bezier curve
                //--------------------------------------------------------
                var attrs = paintPivots.attrs || {};
                mediael.pivotPoints[pix] = mediael.pivotPoints[pix] ||
                                             { ix: pix, medpos: point };
                mediael.pivotPoints[pix].medpos = point;
                mediael.pivotPoints[pix].svgel =
                    nssvg.createsOrUpdates({
                        svgel: mediael.pivotPoints[pix].svgel,
                        parent: parentSVG,
                        type: 'circle',
                        fill: attrs.fill || 'transparent',
                        stroke: attrs.stroke || 'rgba(255,0,0,1)',
                        'stroke-width': attrs['stroke-width'] || 3,
                        cx: point[0],
                        cy: point[1],
                        r: attrs.r || 4,
                        style: attrs.style
                    });
                //--------------------------------------------------------
                // \\// paints pivot of on bezier curve
                //--------------------------------------------------------
            });
        }
        return mediael;
    }
})();
