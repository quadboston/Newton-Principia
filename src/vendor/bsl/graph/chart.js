// Draws a chart in its own svg: a grid with labels, titles, plots, and a
// vertical marker line. All positions and sizes are in viewBox units.
(function () {
    const { nsmethods, nssvg, $$, } = window.b$l.nstree();
    nsmethods.createsChart = createsChart;
    let chartsCreated = 0;
    return;


    //Creates an empty chart at the end of parent$. The margins,
    //{ left, right, top, bottom }, are the space around the plot area, which
    //holds the labels and titles.
    function createsChart({ parent$, width, height, margins }) {
        const clipPathId = 'graph-plot-area-' + (++chartsCreated);
        const svg$ = $$.createSvg('svg')
            .to(parent$)
            .css('display', 'block')
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMidYMid meet');
        return { svg$, drawsChart };


        //Replaces what the chart shows.
        //  columns: the points of all plots, ordered along the curves:
        //      [{ x, y: [y of plot 0, y of plot 1, ...] }, ...]
        //      A y is null where its plot has no value, and Infinity where
        //      the plot has a vertical asymptote.
        //  plots: [{ color, cssClass, isShown }, ...]; cssClass is optional;
        //      where plots overlap, the first one is on top
        //  xMin, xMax, yMin, yMax: the ranges of the axes; each one left out
        //      is found from the points of the shown plots
        //  xLabels, yLabels, gridOpacity: see drawsGrid
        //  titles: see drawsTitles
        //  markerLine: { x, style }; not drawn if x is undefined
        function drawsChart({
            columns,
            plots,
            xMin,
            xMax,
            yMin,
            yMax,
            xLabels,
            yLabels,
            gridOpacity,
            titles,
            markerLine,
        }) {
            svg$.html('');
            if (!columns.length) return;

            const svg = svg$();
            const scale = createsScale({
                ...findsRanges({ columns, plots, xMin, xMax, yMin, yMax }),
                left: margins.left,
                right: width - margins.right,
                top: margins.top,
                bottom: height - margins.bottom,
            });
            nsmethods.drawsGrid({ svg, scale, xLabels, yLabels, gridOpacity });
            drawsTitles(svg, titles);
            nsmethods.drawsPlots({ svg, scale, columns, plots, clipPathId });
            drawsMarkerLine(svg, scale, markerLine);
        }
    }


    //Returns the four ends of the axes, finding those that are undefined.
    function findsRanges({ columns, plots, xMin, xMax, yMin, yMax }) {
        if (xMin === undefined || xMax === undefined) {
            const xs = columns.map(column => column.x);
            xMin = xMin ?? Math.min(...xs);
            xMax = xMax ?? Math.max(...xs);
        }
        if (yMin === undefined || yMax === undefined) {
            const ys = columns.flatMap(column => column.y.filter(
                (y, plotIndex) => plots[plotIndex].isShown &&
                                  y !== null && y !== Infinity
            ));
            yMin = yMin ?? Math.min(...ys);
            yMax = yMax ?? Math.max(...ys);
        }
        return { xMin, xMax, yMin, yMax };
    }


    //Returns the ends of the axes, the edges of the plot area, and
    //functions that convert a point's x and y to positions in the svg.
    function createsScale({
        xMin, xMax, yMin, yMax, left, right, top, bottom,
    }) {
        const xRange = avoidsZero(xMax - xMin);
        const yRange = avoidsZero(yMax - yMin);
        return {
            xMin, xMax, yMin, yMax, left, right, top, bottom,
            xToSvg: x => left + (x - xMin) / xRange * (right - left),
            yToSvg: y => bottom - (y - yMin) / yRange * (bottom - top),
        };
    }


    //keeps a range usable as a divisor when all values are the same
    function avoidsZero(range) {
        const SMALLEST = 1e-150;
        if (Math.abs(range) >= SMALLEST) return range;
        return range < 0 ? -SMALLEST : SMALLEST;
    }


    //titles: [{ html, x, y, rotate, style }, ...]; rotate is optional: the
    //degrees to turn the text clockwise about its x, y
    function drawsTitles(svg, titles) {
        titles.forEach(({ html, x, y, rotate, style }) => {
            const text = nssvg.createsOrUpdates({
                type: 'text',
                parent: svg,
                x,
                y,
                transform: rotate && `rotate(${rotate} ${x} ${y})`,
                style,
            });
            text.innerHTML = html;
        });
    }


    function drawsMarkerLine(svg, scale, { x, style }) {
        if (x === undefined) return;
        const svgX = scale.xToSvg(x);
        nssvg.polyline({
            pivots: [[svgX, scale.top], [svgX, scale.bottom]],
            parent: svg,
            style,
        });
    }
})();
