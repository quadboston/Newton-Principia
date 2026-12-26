// Draws a chart's grid lines and their labels.
(function () {
    const { nsmethods, nssvg, } = window.b$l.nstree();
    nsmethods.drawsGrid = drawsGrid;
    return;


    //scale: from createsScale in chart.js
    //xLabels, yLabels: { offsetX, offsetY, minDecimals, style }; the offsets
    //    are from the bottom of a vertical line, or the left end of a
    //    horizontal one, to the label's text position
    //gridOpacity: from 0 to 1, for the lines with labels; those between them
    //    are fainter
    function drawsGrid({ svg, scale, xLabels, yLabels, gridOpacity }) {
        const { left, right, top, bottom, xToSvg, yToSvg } = scale;
        const drawsHorizontalLine = (y, stroke) =>
            drawsLine([left, yToSvg(y)], [right, yToSvg(y)], stroke);
        const drawsVerticalLine = (x, stroke) =>
            drawsLine([xToSvg(x), top], [xToSvg(x), bottom], stroke);

        drawsGridOfAxis({
            min: scale.yMin,
            max: scale.yMax,
            drawsGridLine: drawsHorizontalLine,
            drawsLabel: (y, step) =>
                drawsLabel(y, step, [left, yToSvg(y)], yLabels),
            //lines an even number of steps from 0, so 0 is labeled whenever
            //it's on the axis
            keepsLabelWhenCrowded: (y, step) => Math.round(y / step) % 2 === 0,
        });
        drawsGridOfAxis({
            min: scale.xMin,
            max: scale.xMax,
            drawsGridLine: drawsVerticalLine,
            drawsLabel: (x, step) =>
                drawsLabel(x, step, [xToSvg(x), bottom], xLabels),
            //every other line, from the second
            keepsLabelWhenCrowded: (x, step, lineIndex) => lineIndex % 2 === 1,
        });
        return;


        //Draws the lines of one axis, at round values between min and max.
        function drawsGridOfAxis({
            min, max, drawsGridLine, drawsLabel, keepsLabelWhenCrowded,
        }) {
            const SMALLEST_RANGE = 1e-100;
            //with more steps between labels than this, half are left out
            const MOST_LABEL_STEPS = 3;
            const range = max - min;
            if (!(range > SMALLEST_RANGE)) return;

            const labelStep = findsLabelStep(min, range);
            const labeledValues = roundValues(min, max, labelStep);
            const isCrowded = Math.floor(
                (max - labeledValues[0]) / labelStep) > MOST_LABEL_STEPS;
            labeledValues.forEach((value, lineIndex) => {
                drawsGridLine(value, `rgba(0, 0, 0, ${gridOpacity})`);
                if (!isCrowded ||
                    keepsLabelWhenCrowded(value, labelStep, lineIndex)) {
                    drawsLabel(value, labelStep);
                }
            });
            roundValues(min, max, labelStep * 0.1).forEach(value => {
                drawsGridLine(value, `rgba(0, 0, 0, ${0.2 * gridOpacity})`);
            });
        }

        function drawsLine(start, end, stroke) {
            nssvg.polyline({
                pivots: [start, end],
                parent: svg,
                style: { stroke },
            });
        }

        function drawsLabel(value, step, [x, y], labels) {
            //enough decimals to tell neighbouring lines apart
            const stepDecimals = Math.max(0, Math.round(-Math.log10(step)));
            nssvg.printText({
                text: value.toFixed(Math.max(labels.minDecimals, stepDecimals)),
                x: x + labels.offsetX,
                y: y + labels.offsetY,
                parent: svg,
                style: labels.style,
            });
        }
    }


    //Returns the largest power of 10 that is at most half the range.
    function findsLabelStep(min, range) {
        //A step more than 13 digits smaller than min would be lost to
        //rounding when added to it.
        const exponent = Math.max(
            Math.floor(Math.log10(range)),
            Math.floor(Math.log10(Math.abs(min)) - 13),
        );
        const step = Math.pow(10, exponent);
        return step > range * 0.5 ? step * 0.1 : step;
    }


    //Returns the multiples of step from min to max.
    function roundValues(min, max, step) {
        const values = [];
        for (let value = Math.ceil(min / step) * step; value <= max;
            value += step) {
            values.push(value);
        }
        return values;
    }
})();
