(function () {
    const {
        nsmethods,
        nssvg,
        eachprop,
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
        const graphFM_self = { gmedia$: null };
        const clipPathId = 'graph-plot-area-' + (++graphsCreated);
        creates_svgDomEl();

        const plotIx2plotSvg = graphFM_self.plotIx2plotSvg = [];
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
            const polylines = [];
            const find_xMin = typeof xMin === 'undefined';
            const find_xMax = typeof xMax === 'undefined';
            const find_yMin = typeof yMin === 'undefined';
            const find_yMax = typeof yMax === 'undefined';
            const find_y    = find_yMin || find_yMax;
            const doFind    = find_xMin || find_xMax || find_y;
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
            let rangeX = xMax - xMin;
            let rangeY = yMax - yMin;
            const SMALLNESS = 1e-150;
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
            const marginY = top;
            const marginX = left;
            const dimY_withMarg = dimY - top - bottom;
            const dimX_withMarg = dimX - left - right;

            //==================================================
            // //\\ converts graphArray to polylines
            //==================================================
            ///effective polylines - masked lines are erased,
            ///
            ///note: this must work for sparse array too
            const asymptotes = [];
            graphArray.forEach((points) => {
                const mediaX = marginX + (points.x - xMin) / rangeX * dimX_withMarg;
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
                    let mediaY = marginY + dimY_withMarg -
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
            drawGraphLegend({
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
            const gMedia = graphFM_self.gmedia$();
            //hides parts of plots outside xMin..xMax, yMin..yMax, such as
            //values above a capped yMax
            nsmethods.setsPlotAreaClip(gMedia, clipPathId, marginX, marginY,
                                       dimX_withMarg, dimY_withMarg);
            polylines.forEach((pl, plix) => {
                if (!pl) return;
                const plotSvg = plotIx2plotSvg[plix] = nssvg.polyline({
                    svgel: plotIx2plotSvg[plix],
                    pivots: pl,
                    parent: gMedia,
                    style: { stroke: colorThreadArray[plix] },
                    'stroke-width': 2,
                });
                plotSvg.setAttribute('clip-path', 'url(#' + clipPathId + ')');
            });
            nsmethods.drawsAsymptotes(gMedia, asymptotes, colorThreadArray,
                                      marginX, marginY, dimX_withMarg, dimY_withMarg);
            //======================================================
            // \\// draws svg-plots from polylines
            //======================================================

            drawMarkerLine({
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


        //==================================================
        // //\\ builds svg-graph-container
        //==================================================
        function creates_svgDomEl() {
            const g$ = graphFM_self.gmedia$ = $$.svg()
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


    ///==========================================
    /// API engine
    ///==========================================
    function drawGraphLegend({
        graphFM_self,
        axisXLegend,
        axisYLegend,
        dimX_withMarg,
        marginX,
        dimY_withMarg,
        marginY,
    }) {
        //======================================================
        // //\\ draws legend
        //======================================================
        drawsLegendl({ legend: axisYLegend });
        //the x legend's positions are from the plot's bottom right corner
        drawsLegendl({ legend: axisXLegend,
            offset: {
                x: dimX_withMarg + marginX,
                y: dimY_withMarg + marginY,
        } });
        //======================================================
        // \\// draws legend
        //======================================================
        return;


        //==================================================
        // //\\ draws x and y axes legends
        //==================================================
        function drawsLegendl({ legend, offset }) {
            offset = offset || { x: 0, y: 0 };
            const med = graphFM_self.gmedia$();
            legend.forEach(subLeg => {
                const sstyle = subLeg.style;
                if (subLeg.text.match(/^\s*<text>/)) {
                        const html = subLeg.text.replace(/<text>/, '').replace(/<\/text>/, '');
                        const x = offset.x + subLeg.x;
                        const y = offset.y + subLeg.y;
                        const t = $$.cNS('text')
                            .to(med)
                            .aNS('x', x)
                            .aNS('y', y)
                            ();
                        //optional: degrees to turn the text about its x, y;
                        //-90 runs it upward
                        if (subLeg.rotate) {
                            t.setAttribute('transform',
                                `rotate(${subLeg.rotate} ${x} ${y})`);
                        }
                        t.innerHTML = html;
                        eachprop(sstyle, (prop, pname) => {
                           t.style[pname] = prop;
                        });
                } else {
                    nssvg.printText({
                        text: subLeg.text,
                        x: offset.x + subLeg.x,
                        y: offset.y + subLeg.y,
                        parent: med,
                        style: sstyle,
                    });
                }
            });
        }
        //==================================================
        // \\// draws x and y axes legends
        //==================================================
    }


    ///======================================================
    /// draws a vertical marker line at a graph column, or at
    /// abscissaX when given
    ///======================================================
    function drawMarkerLine({
        graphFM_self,
        graphArray,
        abscissaIxValue,
        abscissaX, //optional: the line's x, in place of the column's x
        marginX,
        marginY,
        rangeX,
        xMin,
        dimB,
        dimA,
        markerLineStyle,
    }) {
        const graphElement = graphArray[Math.floor(abscissaIxValue)];
        if (!graphElement) return;

        const lineX = typeof abscissaX === 'number' ? abscissaX : graphElement.x;
        const l_media = marginX + (lineX - xMin) / rangeX * dimA;
        const pivots = [[l_media, marginY], [l_media, marginY + dimB],];

        //======================================================
        // //\\ prints marker line
        //======================================================
        nssvg.polyline({
            pivots,
            parent: graphFM_self.gmedia$(),
            style: markerLineStyle,
        });
        //======================================================
        // \\// prints marker line
        //======================================================
    }
})();
