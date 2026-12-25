(function () {
    const {
        nsmethods,
        nssvg,
        eachprop,
        $$,
    } = window.b$l.nstree();
    nsmethods.createsChart = createsChart;
    let graphsCreated = 0;
    return;


    ///==========================================
    /// API engine
    ///==========================================
    function createsChart({
            parent,
            chartWidth,   //svg inner width in svg-ViewBox
            chartHeight,   //svg inner height in svg-ViewBox
    }) {
        const chart = { svg$: null };
        const clipPathId = 'graph-plot-area-' + (++graphsCreated);
        createsSvg();

        const plotSvgs = chart.plotSvgs = [];
        chart.drawsChart              = drawsChart;
        return chart;


        ///==========================================
        /// API engine
        ///==========================================
        function drawsChart({
                //first array mast be enabled
                shownPlots,

                //first index along the path, next=number of plots
                columns,

                plotColors,

                //optional, if not set will be found,
                //does not find yMin, yMax for each single function y(x), finds
                //only for an entire population of functions y(x),
                xMin,
                xMax,
                yMin,
                yMax,

                margins,    //{ left, right, top, bottom }, the space on each
                            //side of the plot in viewBox units

                xLabels,      //style of the axis labels
                yLabels,
                yTitles,
                xTitles,
                markerLine,
                gridOpacity,
        }) {
            chart.svg$.html('');
            const polylines = [];
            const find_xMin = typeof xMin === 'undefined';
            const find_xMax = typeof xMax === 'undefined';
            const find_yMin = typeof yMin === 'undefined';
            const find_yMax = typeof yMax === 'undefined';
            const find_y    = find_yMin || find_yMax;
            const doFind    = find_xMin || find_xMax || find_y;
            //----------------------------------------
            // //\\ autosets x and y ranges preventing
            //      x and y to go outside chartWidth, chartHeight
            //----------------------------------------
            if (doFind) {
                columns.forEach((points) => {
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
                        points.y.forEach((pointY, plotIndex) => {
                            if (!shownPlots[plotIndex]) return;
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
            //plotLeft and plotTop are the plot's left and top edges
            const plotTop = top;
            const plotLeft = left;
            const plotHeight = chartHeight - top - bottom;
            const plotWidth = chartWidth - left - right;

            //==================================================
            // //\\ converts columns to polylines
            //==================================================
            ///effective polylines - masked lines are erased,
            ///
            ///note: this must work for sparse array too
            const asymptotes = [];
            columns.forEach((points) => {
                const mediaX = plotLeft + (points.x - xMin) / rangeX * plotWidth;
                //masks makes polylines[ plotIndex ] undefined where plotIndex has empty mask
                points.y.forEach((pointY, plotIndex) => {
                    //creates holes in polylines array
                    if (!shownPlots[plotIndex]) return;

                    //null: this plot has no value at this x
                    if (pointY === null) return;
                    //Infinity: the plot runs to the top of the graph here,
                    //and gets an asymptote line
                    if (pointY === Infinity) {
                        asymptotes.push({ mediaX, plotIndex });
                    }
                    let mediaY = plotTop + plotHeight -
                                 (pointY - yMin) / rangeY * plotHeight;
                    //keeps points within ten plot heights of the plot,
                    //because Firefox leaves out parts of a polyline that
                    //has points millions of pixels away; the clip path
                    //hides everything outside the plot
                    const farY = 10 * plotHeight;
                    mediaY = Math.max(plotTop - farY,
                        Math.min(plotTop + plotHeight + farY, mediaY));
                    //makes holes in array:
                    polylines[plotIndex] = polylines[plotIndex] || [];
                    polylines[plotIndex].push([mediaX, mediaY]);
                });
            });
            //==================================================
            // \\// converts columns to polylines
            //==================================================

            nsmethods.drawsGrid({
                chart,
                plotLeft,
                plotTop,
                rangeY,
                rangeX,
                xLabels,
                yLabels,
                yMax,
                yMin,
                xMax,
                xMin,
                plotWidth,
                plotHeight,
                gridOpacity,
            });
            drawsTitles({
                chart,
                xTitles,
                yTitles,
                plotWidth,
                plotLeft,
                plotHeight,
                plotTop,
            });

            //======================================================
            // //\\ draws svg-plots from polylines
            //======================================================
            const svg = chart.svg$();
            //hides parts of plots outside xMin..xMax, yMin..yMax, such as
            //values above a capped yMax
            nsmethods.setsPlotAreaClip(svg, clipPathId, plotLeft, plotTop,
                                       plotWidth, plotHeight);
            polylines.forEach((polyline, plotIndex) => {
                if (!polyline) return;
                const plotSvg = plotSvgs[plotIndex] = nssvg.polyline({
                    svgel: plotSvgs[plotIndex],
                    pivots: polyline,
                    parent: svg,
                    style: { stroke: plotColors[plotIndex] },
                    'stroke-width': 2,
                });
                plotSvg.setAttribute('clip-path', 'url(#' + clipPathId + ')');
            });
            nsmethods.drawsAsymptotes(svg, asymptotes, plotColors,
                                      plotLeft, plotTop, plotWidth, plotHeight);
            //======================================================
            // \\// draws svg-plots from polylines
            //======================================================

            drawsMarkerLine({
                chart,
                columns,
                plotLeft,
                plotTop,
                rangeX,
                xMin,
                lengthB: plotHeight,
                lengthA: plotWidth,
                lineStyle: markerLine.lineStyle,
                columnIndex: markerLine.columnIndex,
                valueX: markerLine.valueX,
            });
        }


        //==================================================
        // //\\ builds svg-graph-container
        //==================================================
        function createsSvg() {
            const svg$ = chart.svg$ = $$.svg()
                .to(parent)
                .css('display', 'block')
                ;
            svg$.aNS(
                'viewBox', '0 0 ' +
                chartWidth + ' ' +
                chartHeight
            );
            svg$.aNS('preserveAspectRatio', "xMidYMid meet");
        }
        //==================================================
        // \\// builds svg-graph-container
        //==================================================
    }


    ///==========================================
    /// API engine
    ///==========================================
    function drawsTitles({
        chart,
        xTitles,
        yTitles,
        plotWidth,
        plotLeft,
        plotHeight,
        plotTop,
    }) {
        //======================================================
        // //\\ draws titles
        //======================================================
        drawsTitleList({ titles: yTitles });
        //the x legend's positions are from the plot's bottom right corner
        drawsTitleList({ titles: xTitles,
            offset: {
                x: plotWidth + plotLeft,
                y: plotHeight + plotTop,
        } });
        //======================================================
        // \\// draws titles
        //======================================================
        return;


        //==================================================
        // //\\ draws x and y axes legends
        //==================================================
        function drawsTitleList({ titles, offset }) {
            offset = offset || { x: 0, y: 0 };
            const svg = chart.svg$();
            titles.forEach(title => {
                const style = title.style;
                if (title.text.match(/^\s*<text>/)) {
                        const html = title.text.replace(/<text>/, '').replace(/<\/text>/, '');
                        const x = offset.x + title.x;
                        const y = offset.y + title.y;
                        const t = $$.cNS('text')
                            .to(svg)
                            .aNS('x', x)
                            .aNS('y', y)
                            ();
                        //optional: degrees to turn the text about its x, y;
                        //-90 runs it upward
                        if (title.rotate) {
                            t.setAttribute('transform',
                                `rotate(${title.rotate} ${x} ${y})`);
                        }
                        t.innerHTML = html;
                        eachprop(style, (prop, pname) => {
                           t.style[pname] = prop;
                        });
                } else {
                    nssvg.printText({
                        text: title.text,
                        x: offset.x + title.x,
                        y: offset.y + title.y,
                        parent: svg,
                        style: style,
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
    /// valueX when given
    ///======================================================
    function drawsMarkerLine({
        chart,
        columns,
        columnIndex,
        valueX, //optional: the line's x, in place of the column's x
        plotLeft,
        plotTop,
        rangeX,
        xMin,
        lengthB,
        lengthA,
        lineStyle,
    }) {
        const graphElement = columns[Math.floor(columnIndex)];
        if (!graphElement) return;

        const x = typeof valueX === 'number' ? valueX : graphElement.x;
        const position = plotLeft + (x - xMin) / rangeX * lengthA;
        const pivots = [[position, plotTop], [position, plotTop + lengthB],];

        //======================================================
        // //\\ prints marker line
        //======================================================
        nssvg.polyline({
            pivots,
            parent: chart.svg$(),
            style: lineStyle,
        });
        //======================================================
        // \\// prints marker line
        //======================================================
    }
})();
