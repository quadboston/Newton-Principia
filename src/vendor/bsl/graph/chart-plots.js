// Draws a chart's plots and marks their vertical asymptotes.
(function () {
    const { nsmethods, nssvg, } = window.b$l.nstree();
    nsmethods.drawsPlots = drawsPlots;
    return;


    //scale: from createsScale in chart.js
    //columns, plots: see drawsChart in chart.js
    //clipPathId: an id for the svg element that hides what is outside the
    //    plot area, such as values above yMax
    function drawsPlots({ svg, scale, columns, plots, clipPathId }) {
        createsClipPath(svg, scale, clipPathId);
        const asymptotes = [];
        //later svg elements cover earlier ones, so the first plot goes last
        plots.map((plot, plotIndex) => ({ ...plot, plotIndex })).reverse()
            .filter(plot => plot.isShown)
            .forEach(({ color, cssClass, plotIndex }) => {
                const points = columns
                    .map(({ x, y }) => ({ x, y: y[plotIndex] }))
                    .filter(({ y }) => y !== null);
                if (!points.length) return;

                const polyline = nssvg.polyline({
                    pivots: points.map(point => pointToSvg(point, scale)),
                    parent: svg,
                    style: { stroke: color },
                    'stroke-width': 2,
                });
                polyline.setAttribute('clip-path', `url(#${clipPathId})`);
                if (cssClass) {
                    polyline.setAttribute('class', cssClass);
                }
                points.filter(({ y }) => y === Infinity).forEach(({ x }) =>
                    asymptotes.push({ svgX: scale.xToSvg(x), color }));
            });
        drawsAsymptotes(svg, scale, asymptotes);
    }


    //Returns the point's position, at most ten plot heights above or below
    //the plot area, because Firefox leaves out parts of a polyline that has
    //points millions of pixels away. This also gives an infinite y a
    //position.
    function pointToSvg({ x, y }, { xToSvg, yToSvg, top, bottom }) {
        const farthest = 10 * (bottom - top);
        const svgY = Math.max(top - farthest,
            Math.min(bottom + farthest, yToSvg(y)));
        return [xToSvg(x), svgY];
    }


    //The clip path is the plot area, widened by half the width of a plot's
    //line, so a curve along an edge keeps its full width.
    function createsClipPath(svg, { left, right, top, bottom }, id) {
        const HALF_LINE = 1;
        const clipPath = nssvg.createsOrUpdates({ type: 'clipPath', parent: svg, id });
        nssvg.createsOrUpdates({
            type: 'rect',
            parent: clipPath,
            x: left - HALF_LINE,
            y: top - HALF_LINE,
            width: right - left + 2 * HALF_LINE,
            height: bottom - top + 2 * HALF_LINE,
        });
    }


    //Draws a dashed vertical line across the plot area for each asymptote,
    //marked "∞" at the top. asymptotes: [{ svgX, color }, ...]
    function drawsAsymptotes(svg, { left, right, top, bottom }, asymptotes) {
        const FONT_SIZE = 40;
        const LABEL_WIDTH = FONT_SIZE;
        const LABEL_GAP = 6;
        const group = nssvg.createsOrUpdates({
            type: 'g', parent: svg, 'class': 'graph-asymptotes',
        });
        //the left edges of the labels drawn so far
        const labelLefts = [];
        asymptotes.forEach(({ svgX, color }) => {
            nssvg.createsOrUpdates({
                type: 'line',
                parent: group,
                x1: svgX,
                x2: svgX,
                y1: top,
                y2: bottom,
                stroke: color,
                'stroke-width': 2,
                'stroke-dasharray': '8 6',
            });

            //the label goes on the side with more room
            const isOnRight = svgX < (left + right) / 2;
            const labelX = svgX + (isOnRight ? LABEL_GAP : -LABEL_GAP);
            const labelLeft = isOnRight ? labelX : labelX - LABEL_WIDTH;
            //asymptotes close to each other share one label
            if (labelLefts.some(
                other => Math.abs(other - labelLeft) < LABEL_WIDTH)) {
                return;
            }
            labelLefts.push(labelLeft);
            nssvg.printText({
                text: '∞',
                parent: group,
                x: labelX,
                y: top + FONT_SIZE,
                'text-anchor': isOnRight ? 'start' : 'end',
                //as a style, because the page's stylesheet sets svg text to
                //a small black font
                style: {
                    'font-size': `${FONT_SIZE}px`,
                    fill: color,
                    stroke: color,
                },
            });
        });
    }
})();
