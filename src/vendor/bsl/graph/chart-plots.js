(function () {
    const {
        nsmethods,
    } = window.b$l.nstree();
    nsmethods.setsPlotAreaClip = setsPlotAreaClip;
    nsmethods.drawsAsymptotes = drawsAsymptotes;
    return;


    ///clip region for plots: the plot area, widened by half the
    ///plot stroke so curves along an edge are not thinned
    function setsPlotAreaClip(svg, clipPathId, plotLeft, plotTop, width, height) {
        const SVG_NS = 'http://www.w3.org/2000/svg';
        const HALF_STROKE = 1;
        const clip = document.createElementNS(SVG_NS, 'clipPath');
        clip.setAttribute('id', clipPathId);
        svg.appendChild(clip);
        const rect = document.createElementNS(SVG_NS, 'rect');
        clip.appendChild(rect);
        rect.setAttribute('x', plotLeft - HALF_STROKE);
        rect.setAttribute('y', plotTop - HALF_STROKE);
        rect.setAttribute('width', width + 2 * HALF_STROKE);
        rect.setAttribute('height', height + 2 * HALF_STROKE);
    }


    ///a dashed vertical line across the plot area, marked "∞" at the
    ///top, in the plot's color, for each place where a plot is infinite
    function drawsAsymptotes(svg, asymptotes, colors,
                             plotLeft, plotTop, width, height) {
        const SVG_NS = 'http://www.w3.org/2000/svg';
        const FONT_SIZE = 40;
        const LABEL_GAP = 6;
        const group = document.createElementNS(SVG_NS, 'g');
        group.setAttribute('class', 'graph-asymptotes');
        svg.appendChild(group);
        //x spans of labels drawn so far, so close asymptotes share one
        const labelSpans = [];
        const LABEL_WIDTH = FONT_SIZE;
        asymptotes.forEach(({ mediaX, plotIndex }) => {
            const color = colors[plotIndex];
            const line = document.createElementNS(SVG_NS, 'line');
            line.setAttribute('x1', mediaX);
            line.setAttribute('x2', mediaX);
            line.setAttribute('y1', plotTop);
            line.setAttribute('y2', plotTop + height);
            line.setAttribute('stroke', color);
            line.setAttribute('stroke-width', 2);
            line.setAttribute('stroke-dasharray', '8 6');
            group.appendChild(line);

            //label on the side with more room
            const onRight = mediaX < plotLeft + width / 2;
            const labelX = mediaX + (onRight ? LABEL_GAP : -LABEL_GAP);
            const span = onRight ? [labelX, labelX + LABEL_WIDTH] :
                                   [labelX - LABEL_WIDTH, labelX];
            if (labelSpans.some(([a, b]) => span[0] < b && a < span[1])) {
                return;
            }
            labelSpans.push(span);
            const label = document.createElementNS(SVG_NS, 'text');
            label.setAttribute('x', labelX);
            label.setAttribute('y', plotTop + FONT_SIZE);
            label.setAttribute('text-anchor', onRight ? 'start' : 'end');
            //inline style, because the page's stylesheet sets svg text
            //to a small black font
            label.setAttribute('style', `font-size: ${FONT_SIZE}px; ` +
                `fill: ${color}; stroke: ${color};`);
            label.textContent = '∞';
            group.appendChild(label);
        });
    }
})();
