(function () {
    var {
        nsmethods,
        haz,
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
            svgWidthCssValue,
            svgHeightCssValue,
            dimX,   //svg inner width in svg-ViewBox
            dimY,   //svg inner height in svg-ViewBox
    }) {
        var graphFM_self = { gmedia$: null, gridIsPainted: false };
        const clipPathId = 'graph-plot-area-' + (++graphsCreated);
        creates_svgDomEl();

        //todm: way to go to speed up graphs
        //var polylinesLablesSVGs$ = [];
        var plotIx2plotSvg = graphFM_self.plotIx2plotSvg = [];
        graphFM_self.drawGraph              = drawGraph;
        graphFM_self.nonefyDom              = nonefyDom;
        graphFM_self.changesInnerDimensions = changesInnerDimensions;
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
                style,


                //optional, if not set will be found,
                //does not find yMin, yMax for each single function y(x), finds
                //only for an entire population of functions y(x),
                xMin,
                xMax,
                yMin,
                yMax,
                //yRangeFromAverageY //todm a flage to set meaningful y-max,

                xRangeFilter,   //optional, restricts data arrays: ignores abscissas out of
                                //prescribed range
                drawDecimalY,
                drawDecimalX,
                doSideAxes,
                margins,    //optional, with doSideAxes: { left, right, top,
                            //bottom }, the space on each side of the plot in
                            //viewBox units; a side not given gets the default
                printAxisDigits,
                    printAxisXDigits,
                    printAxisYDigits,

                axisX,      //optional, set to default if missed, API is as in default below
                axisY,      //optional, set to default if missed, API is as in default below
                axisYLegend,
                axisXLegend,
                drawAllAxes,
                plotsCount_overrider,
                doPaintGridOnlyOnce,
                markerLine,
                brightenGrid,
        }) {
            style = style || {};
            //nonefyDom();
            //creates_svgDomEl();
            //perhaps too expensive ... we already do reattach plots later, but not
            //preserve grid yet .. but grid is a hell expesive ... plot is nothing,
            graphFM_self.gmedia$.css('display', 'block');
            if (!doPaintGridOnlyOnce || !graphFM_self.gridIsPainted) {
                graphFM_self.gmedia$.html('');
            }
            var polylines = [];
            var rangeX;
            var find_xMin = typeof xMin === 'undefined';
            var find_xMax = typeof xMax === 'undefined';
            var find_yMin = typeof yMin === 'undefined';
            var find_yMax = typeof yMax === 'undefined';
            var find_y    = find_yMin || find_yMax;
            var doFind    = find_xMin || find_xMax || find_y;
            //----------------------------------------------
            // //\\ finds number of polylines
            //      plotsScaffold - format definition
            //----------------------------------------------
            var plotsScaffold = [];
            graphArray.forEach((points, pix) => {
                //"undefined", '' skipped
                //they are skipped anyway:
                //if( !points ) return;
                points.y.forEach((pointY, yix) => {
                    if (graphArrayMask && !graphArrayMask[yix]) return;
                    plotsScaffold[yix] = plotsScaffold[yix] || [];
                    // plotsScaffold - format definition
                    plotsScaffold[yix].push([points.x, pointY]);
                });
            });
            var plotsCount = plotsScaffold.length;
            plotsCount = plotsCount_overrider || plotsCount;
            var plotCurvesCount = plotsCount;
            //----------------------------------------------
            // \\// finds number of polylines
            //----------------------------------------------


            //----------------------------------------
            // //\\ autosets x and y ranges preventing
            //      x and y to go outside dimX, dimY
            //----------------------------------------
            if (doFind) {
                graphArray.forEach((points, pix) => {
                    //"undefined", null, '' skipped
                    if (!points) return;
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
                            if (graphArrayMask && !graphArrayMask[yix]) return;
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


            if (doSideAxes) {
                //shrinks graph area to leave space for axes
                var SHRINK_RATIO = 0.2;
                const defaultMarginX = dimX * SHRINK_RATIO / 2;
                const defaultMarginY = dimY * SHRINK_RATIO / 2;
                const {
                    left = defaultMarginX, right = defaultMarginX,
                    top = defaultMarginY, bottom = defaultMarginY,
                } = margins || {};
                //marginX and marginY are the plot's left and top edges
                var marginY = top;
                var marginX = left;
                var dimY_withMarg = dimY - top - bottom;
                var dimX_withMarg = dimX - left - right;
                if (drawAllAxes) {
                    ////possibly decreases available plotsCount from available
                    ////graph container width
                    var extraAxisWidth = marginX/2 * (plotsCount-1);
                    if (extraAxisWidth > dimX_withMarg/2) {
                        plotsCount = Math.floor((dimX_withMarg/2) / (marginX/2) + 1);
                        extraAxisWidth = marginX/2 * (plotsCount-1);
                    }
                    dimX_withMarg -= extraAxisWidth;
                }
            } else {
                var marginY = 0;
                var marginX = 0;
                var dimY_withMarg = dimY;
                var dimX_withMarg = dimX;
            }

            //==================================================
            // //\\ converts graphArray to polylines
            //==================================================
            ///effective polylines - masked lines are erased,
            ///
            ///note: this must work for sparse array too
            const asymptotes = [];
            graphArray.forEach((points, pix) => {
                //"undefined", null, '' skipped
                if (!points) return;

                var x = points.x;
                var mediaX = marginX + (points.x - xMin) / rangeX * dimX_withMarg;
                if (xRangeFilter) {
                    if (x < xRangeFilter.min) return;
                    if (x > xRangeFilter.max) return;
                }
                //masks makes polylines[ yix ] undefined where yix has empty mask
                points.y.forEach((pointY, yix) => {
                    //creates holes in polylines array
                    if (graphArrayMask && !graphArrayMask[yix]) return;

                    if (plotCurvesCount <= yix) return;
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

            if (!graphFM_self.gridIsPainted) {
                nsmethods.drawGrid8Axes({
                    graphFM_self,
                    colorThreadArray,
                    marginX,
                    marginY,
                    printAxisDigits,

                    printAxisXDigits,
                    printAxisYDigits,

                    drawDecimalX,
                    drawDecimalY,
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

                    drawAllAxes,    //flag and its params
                        plotsScaffold, //optional flag to draw extra Y-axes
                        plotsCount,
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
                if (doPaintGridOnlyOnce) {
                    graphFM_self.gridIsPainted = true;
                }
            }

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
                var effStyle = Object.assign({}, style);
                effStyle.stroke = colorThreadArray[plix];
                let svg = plotIx2plotSvg[plix];
                svg = plotIx2plotSvg[plix] = nssvg.polyline({
                    svgel: svg,
                    pivots: pl,
                    parent: gMedia,
                    style: effStyle,
                    'stroke-width': 2,
                });
                svg.setAttribute('clip-path', 'url(#' + clipPathId + ')');
                if (!svg.parentNode) {
                    //todo why parent is always lost?
                    //ccc( plix+' lost' );
                    //if( svg ) {
                    ////todm why?
                    ////???? adding plot created at the previous graph call
                    gMedia.appendChild(svg);
                }
                /*
                if( plix === 0 ) {
                    if( svg.parentNode !== pervParent ) {
                        ccc( 'not equal' );
                    }
                    pervParent = svg.parentNode;
                }
                */
            });
            //ccc( plotIx2plotSvg );
            drawsAsymptotes(gMedia, asymptotes, colorThreadArray,
                             marginX, marginY, dimX_withMarg, dimY_withMarg);
            //======================================================
            // \\// draws svg-plots from polylines
            //======================================================

            if (markerLine) {
                nsmethods.drawMarkerLine({
                    polylines,
                    graphFM_self,
                    graphArray,

                    colorThreadArray,
                    marginX,
                    marginY,

                    rangeY,
                    rangeX,

                    yMax,
                    yMin,
                    xMax,
                    xMin,

                    dimB: dimY_withMarg,
                    dimA: dimX_withMarg,
                    markerLineStyle: markerLine.markerLineStyle,
                    abscissaIxValue: markerLine.abscissaIxValue,
                    abscissaX: markerLine.abscissaX,
                    numberMarks: markerLine.numberMarks,
                });
            }
            return;
        }


        ///clip region for plots: the plot area, widened by half the
        ///plot stroke so curves along an edge are not thinned
        function setsPlotAreaClip(gMedia, marginX, marginY, width, height) {
            const SVG_NS = 'http://www.w3.org/2000/svg';
            const HALF_STROKE = 1;
            let clip = gMedia.querySelector('#' + clipPathId);
            if (!clip) {
                clip = document.createElementNS(SVG_NS, 'clipPath');
                clip.setAttribute('id', clipPathId);
                clip.appendChild(document.createElementNS(SVG_NS, 'rect'));
                gMedia.appendChild(clip);
            }
            const rect = clip.firstChild;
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
            let group = gMedia.querySelector('.graph-asymptotes');
            if (!group) {
                group = document.createElementNS(SVG_NS, 'g');
                group.setAttribute('class', 'graph-asymptotes');
            }
            //keeps the group above the plots
            gMedia.appendChild(group);
            group.replaceChildren();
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
                ;
            if (typeof svgWidthCssValue !== 'undefined') {
                g$.css('width', svgWidthCssValue);
            }
            if (typeof svgHeightCssValue !== 'undefined') {
                g$.css('height', svgHeightCssValue);
            }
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


        ///==========================================
        /// resizing helper
        ///==========================================
        function changesInnerDimensions({
            dimXnew,
            dimYnew,
        }) {
            dimX = dimXnew;
            dimY = dimYnew;
            ///secures the case if no media yet exists
            var gm$ = haz(graphFM_self, 'gmedia$');
            if (gm$) {
                gm$.aNS('viewBox', '0 0 ' +
                         dimXnew.toFixed() + ' ' + dimYnew.toFixed());
            }
        }


        ///==========================================
        /// cleanup helper
        ///==========================================
        function nonefyDom() {
            graphFM_self.gmedia$ && graphFM_self.gmedia$.css('display', 'none');
        }
    }
})();
