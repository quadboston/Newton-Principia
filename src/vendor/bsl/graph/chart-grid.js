(function () {
    const {
        nsmethods, nssvg,
    } = window.b$l.nstree();
    nsmethods.drawsGrid = drawsGrid;
    return;


    ///==========================================
    /// API engine
    ///==========================================
    function drawsGrid({
        chart,
        plotLeft,
        plotTop,

        rangeY,
        rangeX,
        xLabels,      //style of the labels, see the defaults below
        yLabels,
        yMax,
        yMin,
        xMax,
        xMin,
        plotWidth,
        plotHeight,
        gridOpacity,   //opacity of the grid lines, from 0 to 1
    }) {
        //======================================================
        // //\\ xLabels, yLabels API
        //      todo NEED function in bsl
        //      npaste only first level props
        //------------------------------------------------------
        xLabels = Object.assign(
            {
                'font-size': '20px',
                'font-weight': 'normal',
                fontShiftX: -12, //in media scale
                fontShiftY: +14,
                decimalDigits: 1,
                stroke: 'black', //optional
                fill: 'black', //optional
                'stroke-width': '0.2',   //optional
            },
            xLabels,
        );
        yLabels = Object.assign(
            {
                'font-size': '20px',
                'font-weight': 'normal',
                fontShiftX: -45, //in media scale
                fontShiftY: +5,
                decimalDigits: 1,
                stroke: 'black', //optional
                fill: 'black', //optional
                'stroke-width': '0.2',   //optional
            },
            yLabels,
        );
        //------------------------------------------------------
        // \\// xLabels, yLabels API
        //------------------------------------------------------

        if (rangeY > 1e-100) {
            drawsAxisGrid({
                gridAlongY: true,
                labels: yLabels,
                maxA: yMax,
                minA: yMin,
                lengthB: plotWidth,
                lengthA: plotHeight,
                rangeA: rangeY,
            });
        }
        if (rangeX > 1e-100) {
            drawsAxisGrid({
                gridAlongY: false,
                labels: xLabels,
                maxA: xMax,
                minA: xMin,
                lengthB: plotHeight,
                lengthA: plotWidth,
                rangeA: rangeX,
            });
        }
        return;


        ///======================================================
        /// generic: draws x or y grid and axes
        ///======================================================
        function drawsAxisGrid({
            //A - main direction, like Y
            //B - secondary direction, like X
            gridAlongY,
            labels,
            maxA,
            minA,
            lengthB,
            lengthA,
            rangeA,
        }) {
            const stepLog10     = Math.max(
                Math.floor(Math.log10(rangeA)),
                Math.floor(Math.log10(Math.abs(minA)) - 13),
            );
            let step    = Math.pow(10, stepLog10);
            step        = step > rangeA * 0.5 ? step * 0.1 : step;
            const style = {
                stroke: 'rgba( 0,0,0, ' + (gridOpacity.toFixed(3)) + ')',
            };

            drawsLines({ printsLabels: true });
            step = step * 0.1;
            style.stroke = 'rgba( 0,0,0, ' + (0.2*gridOpacity.toFixed(3)) + ')';
            drawsLines({ printsLabels: false });
            return;

            function drawsLines({ printsLabels }) {
                const firstValue = Math.ceil(minA / step) * step;

                //:for dence x labels protection:
                //:makes caliber sparser
                let lineCount = 0;
                const labelCount = Math.floor((maxA - firstValue) / step);

                for (let value = firstValue; value <= maxA; value += step) {
                    //======================================================
                    // //\\ prepares grid and axes params
                    //======================================================
                    //position is a value of static-part of the grid line:
                    //for "gridAlongX", the line is horizontal, and position is an y-coordinate
                    let position = (value - minA) / rangeA * lengthA;

                    if (gridAlongY) {
                        position = plotTop + lengthA - position;
                    } else {
                        position += plotLeft;
                    }
                    //when labels are thinned to every other gridline, y labels
                    //go on gridlines an even number of steps from 0, so 0 is
                    //labeled whenever it's on the axis; x labels skip the
                    //first gridline and alternate from there
                    const isOddStepFromZero = Math.round(value / step) % 2 !== 0;
                    const skipsLabel = labelCount > 3 &&
                        (gridAlongY ? isOddStepFromZero : !(lineCount%2));

                    //lengthB is live len, no any margins or idle fields,
                    //gridAlongY: paint horizontal lines indexed along axis y
                    const plotRight = plotLeft + lengthB;
                    const pivots = gridAlongY ?
                            [[plotLeft, position], [plotRight, position],]
                            :
                            [[position, plotTop], [position, plotTop + lengthB],]
                            ;
                    //======================================================
                    // \\// prepares grid and axes params
                    //======================================================


                    //======================================================
                    // //\\ prints grid lines
                    //======================================================
                    nssvg.polyline({
                        pivots,
                        parent: chart.svg$(),
                        style,
                    });
                    //======================================================
                    // \\// prints grid lines
                    //======================================================


                    //======================================================
                    // //\\ prints axes digits
                    //======================================================
                    ///forbids too dence marks along axis x
                    if (printsLabels && !skipsLabel) {
                        let x, y;
                        if (gridAlongY) {
                            ////we have horiz. line, putting a serie of dig.
                            ///at its end,
                            x = pivots[0][0] + labels.fontShiftX;
                            y = pivots[0][1] + labels.fontShiftY;
                        } else {
                            x = pivots[1][0] + labels.fontShiftX;
                            y = pivots[1][1] + labels.fontShiftY;
                        }
                        //an axis's decimalDigits is a minimum: labels
                        //get as many digits as the gridline spacing
                        //needs, so close gridlines don't print the
                        //same label
                        const stepDigits =
                            Math.max(0, Math.round(-Math.log10(step)));
                        const decimalDigits =
                            Math.max(labels.decimalDigits, stepDigits);
                        nssvg.printText({
                            text: value.toFixed(decimalDigits),
                            x,
                            y,
                            parent: chart.svg$(),
                            style: {
                                'font-size': labels['font-size'],
                                'font-weight': labels['font-weight'],
                                'stroke-width': labels['stroke-width'],
                                'stroke': labels['stroke'],
                                'fill': labels['fill'],
                                //optional: "end" puts the
                                //label's right edge at x
                                ...(labels['text-anchor'] &&
                                    { 'text-anchor': labels['text-anchor'] }),
                            },
                        });
                    }
                    lineCount++;
                    //======================================================
                    // \\// prints axes digits
                    //======================================================
                }
            }
        }
    }
})();
