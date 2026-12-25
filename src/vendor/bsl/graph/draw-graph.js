(function () {
    var {
        nsmethods,
        nssvg,
        $$,
    } = window.b$l.nstree();
    nsmethods.createsGraphFramework = createsGraphFramework;
    let graphsCreated = 0;
    return;


    ///==========================================
    /// API engine
    ///==========================================
    function createsGraphFramework({
            parent,
            dimX,   //svg inner width in svg-ViewBox
            dimY,   //svg inner height in svg-ViewBox
    }) {
        var graphFM_self = { gmedia$: null };
        const clipPathId = 'graph-plot-area-' + (++graphsCreated);
        creates_svgDomEl();

        var plotIx2plotSvg = graphFM_self.plotIx2plotSvg = [];
        graphFM_self.drawGraph              = drawGraph;
        return graphFM_self;


        ///==========================================
        /// API engine
        ///==========================================
        function drawGraph({
                //first array mast be enabled
                graphArrayMask,

                //first index along the path, next=number of plots
                graphArray,

                colorThreadArray,

                //optional, if not set will be found,
                //does not find yMin, yMax for each single function y(x), finds
                //only for an entire population of functions y(x),
                xMin,
                xMax,
                yMin,
                yMax,

                margins,    //{ left, right, top, bottom }, the space on each
                            //side of the plot in viewBox units

                axisX,      //style of the axis labels
                axisY,
                axisYLegend,
                axisXLegend,
                markerLine,
                brightenGrid,
        }) {
            graphFM_self.gmedia$.html('');
            var polylines = [];
            var find_xMin = typeof xMin === 'undefined';
            var find_xMax = typeof xMax === 'undefined';
            var find_yMin = typeof yMin === 'undefined';
            var find_yMax = typeof yMax === 'undefined';
            var find_y    = find_yMin || find_yMax;
            var doFind    = find_xMin || find_xMax || find_y;
            //----------------------------------------
            // //\\ autosets x and y ranges preventing
            //      x and y to go outside dimX, dimY
            //----------------------------------------
            if (doFind) {
                graphArray.forEach((points) => {
                    if (find_xMin) {
                        if (typeof xMin === 'undefined') {
                            xMin = points.x;
                        }
                    }
                    if (find_xMax) {
                        if (typeof xMax === 'undefined') {
                            xMax = points.x;
                        }
                    }
                    if (find_yMin) {
                        if (typeof yMin === 'undefined') {
                            yMin = points.y[0];
                        }
                    }
                    if (find_yMax) {
                        if (typeof yMax === 'undefined') {
                            yMax = points.y[0];
                        }
                    }
                    if (find_xMin && xMin > points.x) {
                        xMin = points.x;
                    }
                    if (find_xMax && xMax < points.x) {
                        xMax = points.x;
                    }

                    if (find_y) {
                        points.y.forEach((pointY, yix) => {
                            if (!graphArrayMask[yix]) return;
                            //null: this plot has no value at this x;
                            //Infinity: it has a vertical asymptote here
                            if (pointY === null || pointY === Infinity) {
                                return;
                            }
                            if (find_yMin && yMin > pointY) {
                                yMin = pointY;
                            }
                            if (find_yMax && yMax < pointY) {
                                yMax = pointY;
                            }
                        });
                    }
                });
            }
            if (typeof yMin === 'undefined') return; //bs of empty array
            //todm patch
            var rangeX = xMax - xMin;
            var rangeY = yMax - yMin;
            var SMALLNESS = 1e-150;
            if (Math.abs(rangeX) < SMALLNESS) {
                rangeX =  rangeX < 0 ? -SMALLNESS : SMALLNESS;
                xMax = xMin + rangeX;
            }
            if (Math.abs(rangeY) < SMALLNESS) {
                rangeY =  rangeY < 0 ? -SMALLNESS : SMALLNESS;
                yMax = yMin + rangeY;
            }
            //----------------------------------------
            // \\// autosets x and y ranges preventing
            //----------------------------------------

            const { left, right, top, bottom } = margins;
            //marginX and marginY are the plot's left and top edges
            var marginY = top;
            var marginX = left;
            var dimY_withMarg = dimY - top - bottom;
            var dimX_withMarg = dimX - left - right;

            //==================================================
            // //\\ converts graphArray to polylines
            //==================================================
            ///effective polylines - masked lines are erased,
            ///
            ///note: this must work for sparse array too
            const asymptotes = [];
            graphArray.forEach((points) => {
                var mediaX = marginX + (points.x - xMin) / rangeX * dimX_withMarg;
                //masks makes polylines[ yix ] undefined where yix has empty mask
                points.y.forEach((pointY, yix) => {
                    //creates holes in polylines array
                    if (!graphArrayMask[yix]) return;

                    //null: this plot has no value at this x
                    if (pointY === null) return;
                    //Infinity: the plot runs to the top of the graph here,
                    //and gets an asymptote line
                    if (pointY === Infinity) {
                        asymptotes.push({ mediaX, yix });
                    }
                    var mediaY = marginY + dimY_withMarg -
                                 (pointY - yMin) / rangeY * dimY_withMarg;
                    //keeps points within ten plot heights of the plot,
                    //because Firefox leaves out parts of a polyline that
                    //has points millions of pixels away; the clip path
                    //hides everything outside the plot
                    const farY = 10 * dimY_withMarg;
                    mediaY = Math.max(marginY - farY,
                        Math.min(marginY + dimY_withMarg + farY, mediaY));
                    //makes holes in array:
                    polylines[yix] = polylines[yix] || [];
                    polylines[yix].push([mediaX, mediaY]);
                });
            });
            //==================================================
            // \\// converts graphArray to polylines
            //==================================================

            nsmethods.drawGrid8Axes({
                graphFM_self,
                marginX,
                marginY,
                rangeY,
                rangeX,
                axisX,
                axisY,
                yMax,
                yMin,
                xMax,
                xMin,
                dimX_withMarg,
                dimY_withMarg,
                brightenGrid,
            });
            nsmethods.drawGraphLegend({
                graphFM_self,
                axisXLegend,
                axisYLegend,
                dimX_withMarg,
                marginX,
                dimY_withMarg,
                marginY,
            });

            //======================================================
            // //\\ draws svg-plots from polylines
            //======================================================
            let gMedia = graphFM_self.gmedia$();
            //hides parts of plots outside xMin..xMax, yMin..yMax, such as
            //values above a capped yMax
            setsPlotAreaClip(gMedia, marginX, marginY,
                              dimX_withMarg, dimY_withMarg);
            polylines.forEach((pl, plix) => {
                if (!pl) return;
                let svg = plotIx2plotSvg[plix];
                svg = plotIx2plotSvg[plix] = nssvg.polyline({
                    svgel: svg,
                    pivots: pl,
                    parent: gMedia,
                    style: { stroke: colorThreadArray[plix] },
                    'stroke-width': 2,
                });
                svg.setAttribute('clip-path', 'url(#' + clipPathId + ')');
            });
            drawsAsymptotes(gMedia, asymptotes, colorThreadArray,
                             marginX, marginY, dimX_withMarg, dimY_withMarg);
            //======================================================
            // \\// draws svg-plots from polylines
            //======================================================

            nsmethods.drawMarkerLine({
                graphFM_self,
                graphArray,
                marginX,
                marginY,
                rangeX,
                xMin,
                dimB: dimY_withMarg,
                dimA: dimX_withMarg,
                markerLineStyle: markerLine.markerLineStyle,
                abscissaIxValue: markerLine.abscissaIxValue,
                abscissaX: markerLine.abscissaX,
            });
        }


        ///clip region for plots: the plot area, widened by half the
        ///plot stroke so curves along an edge are not thinned
        function setsPlotAreaClip(gMedia, marginX, marginY, width, height) {
            const SVG_NS = 'http://www.w3.org/2000/svg';
            const HALF_STROKE = 1;
            const clip = document.createElementNS(SVG_NS, 'clipPath');
            clip.setAttribute('id', clipPathId);
            gMedia.appendChild(clip);
            const rect = document.createElementNS(SVG_NS, 'rect');
            clip.appendChild(rect);
            rect.setAttribute('x', marginX - HALF_STROKE);
            rect.setAttribute('y', marginY - HALF_STROKE);
            rect.setAttribute('width', width + 2 * HALF_STROKE);
            rect.setAttribute('height', height + 2 * HALF_STROKE);
        }


        ///a dashed vertical line across the plot area, marked "∞" at the
        ///top, in the plot's color, for each place where a plot is infinite
        function drawsAsymptotes(gMedia, asymptotes, colors,
                                 marginX, marginY, width, height) {
            const SVG_NS = 'http://www.w3.org/2000/svg';
            const FONT_SIZE = 40;
            const LABEL_GAP = 6;
            const group = document.createElementNS(SVG_NS, 'g');
            group.setAttribute('class', 'graph-asymptotes');
            gMedia.appendChild(group);
            //x spans of labels drawn so far, so close asymptotes share one
            const labelSpans = [];
            const LABEL_WIDTH = FONT_SIZE;
            asymptotes.forEach(({ mediaX, yix }) => {
                const color = colors[yix];
                const line = document.createElementNS(SVG_NS, 'line');
                line.setAttribute('x1', mediaX);
                line.setAttribute('x2', mediaX);
                line.setAttribute('y1', marginY);
                line.setAttribute('y2', marginY + height);
                line.setAttribute('stroke', color);
                line.setAttribute('stroke-width', 2);
                line.setAttribute('stroke-dasharray', '8 6');
                group.appendChild(line);

                //label on the side with more room
                const onRight = mediaX < marginX + width / 2;
                const labelX = mediaX + (onRight ? LABEL_GAP : -LABEL_GAP);
                const span = onRight ? [labelX, labelX + LABEL_WIDTH] :
                                       [labelX - LABEL_WIDTH, labelX];
                if (labelSpans.some(([a, b]) => span[0] < b && a < span[1])) {
                    return;
                }
                labelSpans.push(span);
                const label = document.createElementNS(SVG_NS, 'text');
                label.setAttribute('x', labelX);
                label.setAttribute('y', marginY + FONT_SIZE);
                label.setAttribute('text-anchor', onRight ? 'start' : 'end');
                //inline style, because the page's stylesheet sets svg text
                //to a small black font
                label.setAttribute('style', `font-size: ${FONT_SIZE}px; ` +
                    `fill: ${color}; stroke: ${color};`);
                label.textContent = '∞';
                group.appendChild(label);
            });
        }


        //==================================================
        // //\\ builds svg-graph-container
        //==================================================
        function creates_svgDomEl() {
            var g$ = graphFM_self.gmedia$ = $$.svg()
                .to(parent)
                .css('display', 'block')
                ;
            g$.aNS(
                'viewBox', '0 0 ' +
                dimX + ' ' +
                dimY
            );
            g$.aNS('preserveAspectRatio', "xMidYMid meet");
        }
        //==================================================
        // \\// builds svg-graph-container
        //==================================================
    }
})();
