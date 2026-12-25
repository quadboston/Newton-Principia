(function () {
    const {
        nsmethods, nssvg,
    } = window.b$l.nstree();
    nsmethods.drawGrid8Axes = drawGrid8Axes;
    return;


    ///==========================================
    /// API engine
    ///==========================================
    function drawGrid8Axes({
        graphFM_self,
        marginX,
        marginY,

        rangeY,
        rangeX,
        axisX,      //style of the labels, see the defaults below
        axisY,
        yMax,
        yMin,
        xMax,
        xMin,
        dimX_withMarg,
        dimY_withMarg,
        brightenGrid,   //opacity of the grid lines, from 0 to 1
    }) {
        //======================================================
        // //\\ axisX, axisY API
        //      todo NEED function in bsl
        //      npaste only first level props
        //------------------------------------------------------
        axisX = Object.assign(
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
            axisX,
        );
        axisY = Object.assign(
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
            axisY,
        );
        //------------------------------------------------------
        // \\// axisX, axisY API
        //------------------------------------------------------

        if (rangeY > 1e-100) {
            drawX0Ygrid({
                gridAlongY: true,
                axisA: axisY,
                maxA: yMax,
                minA: yMin,
                dimB: dimX_withMarg,
                dimA: dimY_withMarg,
                rangeA: rangeY,
            });
        }
        if (rangeX > 1e-100) {
            drawX0Ygrid({
                gridAlongY: false,
                axisA: axisX,
                maxA: xMax,
                minA: xMin,
                dimB: dimY_withMarg,
                dimA: dimX_withMarg,
                rangeA: rangeX,
            });
        }
        return;


        ///======================================================
        /// generic: draws x or y grid and axes
        ///======================================================
        function drawX0Ygrid({
            //A - main direction, like Y
            //B - secondary direction, like X
            gridAlongY,
            axisA,
            maxA,
            minA,
            dimB,
            dimA,
            rangeA,
        }) {
            const decUnitlog     = Math.max(
                Math.floor(Math.log10(rangeA)),
                Math.floor(Math.log10(Math.abs(minA)) - 13),
            );
            let decUnit    = Math.pow(10, decUnitlog);
            decUnit        = decUnit > rangeA * 0.5 ? decUnit * 0.1 : decUnit;
            const style = {
                stroke: 'rgba( 0,0,0, ' + (brightenGrid.toFixed(3)) + ')',
            };

            drawGrid8Axes_aux({ prnAxisDigits: true });
            decUnit = decUnit * 0.1;
            style.stroke = 'rgba( 0,0,0, ' + (0.2*brightenGrid.toFixed(3)) + ')';
            drawGrid8Axes_aux({ prnAxisDigits: false });
            return;

            function drawGrid8Axes_aux({ prnAxisDigits }) {
                const linesStart = Math.ceil(minA / decUnit) * decUnit;

                //:for dence x labels protection:
                //:makes caliber sparser
                let gcount = 0;
                const labelCountEstimation = Math.floor((maxA - linesStart) / decUnit);

                for (let gline = linesStart; gline <= maxA; gline += decUnit) {
                    //======================================================
                    // //\\ prepares grid and axes params
                    //======================================================
                    //l_media is a value of static-part of the grid line:
                    //for "gridAlongX", the line is horizontal, and l_media is an y-coordinate
                    let l_media = (gline - minA) / rangeA * dimA;

                    if (gridAlongY) {
                        l_media = marginY + dimA - l_media;
                    } else {
                        l_media += marginX;
                    }
                    //when labels are thinned to every other gridline, y labels
                    //go on gridlines an even number of steps from 0, so 0 is
                    //labeled whenever it's on the axis; x labels skip the
                    //first gridline and alternate from there
                    const isOddStepFromZero = Math.round(gline / decUnit) % 2 !== 0;
                    const labelForbidden = labelCountEstimation > 3 &&
                        (gridAlongY ? isOddStepFromZero : !(gcount%2));

                    //dimB is live len, no any margins or idle fields,
                    //gridAlongY: paint horizontal lines indexed along axis y
                    const horizontAxisEndX = marginX + dimB;
                    const pivots = gridAlongY ?
                            [[marginX, l_media], [horizontAxisEndX, l_media],]
                            :
                            [[l_media, marginY], [l_media, marginY + dimB],]
                            ;
                    //======================================================
                    // \\// prepares grid and axes params
                    //======================================================


                    //======================================================
                    // //\\ prints grid lines
                    //======================================================
                    nssvg.polyline({
                        pivots,
                        parent: graphFM_self.gmedia$(),
                        style,
                    });
                    //======================================================
                    // \\// prints grid lines
                    //======================================================


                    //======================================================
                    // //\\ prints axes digits
                    //======================================================
                    ///forbids too dence marks along axis x
                    if (prnAxisDigits && !labelForbidden) {
                        let x, y;
                        if (gridAlongY) {
                            ////we have horiz. line, putting a serie of dig.
                            ///at its end,
                            x = pivots[0][0] + axisA.fontShiftX;
                            y = pivots[0][1] + axisA.fontShiftY;
                        } else {
                            x = pivots[1][0] + axisA.fontShiftX;
                            y = pivots[1][1] + axisA.fontShiftY;
                        }
                        //an axis's decimalDigits is a minimum: labels
                        //get as many digits as the gridline spacing
                        //needs, so close gridlines don't print the
                        //same label
                        const stepDigits =
                            Math.max(0, Math.round(-Math.log10(decUnit)));
                        const decimalDigits =
                            Math.max(axisA.decimalDigits, stepDigits);
                        nssvg.printText({
                            text: gline.toFixed(decimalDigits),
                            x,
                            y,
                            parent: graphFM_self.gmedia$(),
                            style: {
                                'font-size': axisA['font-size'],
                                'font-weight': axisA['font-weight'],
                                'stroke-width': axisA['stroke-width'],
                                'stroke': axisA['stroke'],
                                'fill': axisA['fill'],
                                //optional: "end" puts the
                                //label's right edge at x
                                ...(axisA['text-anchor'] &&
                                    { 'text-anchor': axisA['text-anchor'] }),
                            },
                        });
                    }
                    gcount++;
                    //======================================================
                    // \\// prints axes digits
                    //======================================================
                }
            }
        }
    }
})();
