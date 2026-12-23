// Creates a lemma graph: a wrapper over the bsl chart
// (nsmethods.createsGraphFramework) which adds the lemma's
// legends, plot colors, and CSS.
// Any number of graphs can be created.

(function () {
    var { $$, sDomF, nsmethods, haz, globalCss, stdMod, topicColors_repo,
          userOptions, wrkwin, }
        = window.b$l.apptree({ stdModExportList: { createsGraph, }, });
    var GLOBAL_CSS_APPENDED = false;
    //the space around the plot, in the graph's viewBox, which is 1000 by
    //580: the left side holds the y labels, up to 7 characters, and the
    //upright "Force" label; the bottom holds the x labels and, below them,
    //the x-axis title; the top holds the chart title
    const PLOT_MARGINS = { left: 146, right: 60, top: 58, bottom: 84 };
    return;


    //**************************************************
    //**************************************************
    // //\\ instantiable graph
    //**************************************************
    //**************************************************
    function createsGraph({
        parentDom$,
        customXLegend,
    }) {
        const graph = {};
        var colorThreadArray = graph.colorThreadArray = defaultPlotColors();

        //===========================================
        // //\\ fills graph object
        //===========================================
        //exports painter
        graph.drawsGraph = drawsGraph;
        graph.setsGraphVisible = setsGraphVisible;
        const showGraph = createsShowGraphCheckbox(parentDom$);
        ///creates graph dom container
        const { container$, graph_dimX, graph_dimY } =
            createsGraphContainer(parentDom$);
        ///creates low tier api
        graph.chart = nsmethods.createsGraphFramework({
            parent: container$,
            dimX: graph_dimX,
            dimY: graph_dimY,
        });
        //===========================================
        // \\// fills graph object
        //===========================================

        showGraph.checked = userOptions.showingGraph();
        setsGraphVisible(showGraph.checked);
        showGraph.addEventListener('change', () => {
            userOptions.storesShowingGraph(showGraph.checked);
            setsGraphVisible(showGraph.checked);
            wrkwin.start8finish_media8Ess8Legend_resize__upcreate(
                null, !!'doDividorSynch');
        });

        appendsGraphCSS();
        return graph;


        //===================================================
        // //\\ top tier painter which wraps low tier painter
        //===================================================
        function drawsGraph({
            drawDecimalY,
            drawDecimalX,
            printAxisXDigits,
            printAxisYDigits,
            xMin,
            xMax,
            yMin,
            yMax,
        }) {
            drawDecimalY = typeof drawDecimalY === 'undefined' ? true : drawDecimalY;
            drawDecimalX = typeof drawDecimalX === 'undefined' ? true : drawDecimalX;

            //first array mast be enabled
            let graphArrayMask = haz(graph, 'graphArrayMask');

            var { legendText, legendX } = customXLegend ?
                customXLegend() :
                { legendText: 'Distance from force (SP)', legendX: -560 };
            const { textColor, axisYLegend, axisXLegend, } =
                graphAxisLegends(legendText, legendX, graph_dimX, graph_dimY);
            //==================================================
            // //\\ calls api
            // //\\ calls low tier api
            //==================================================
            graph.chart.drawGraph({
                //first array mast be enabled
                graphArrayMask,

                graphArray: graph.graphArray,
                colorThreadArray,
                style: {
                   //'stroke-width' : 2, //destroys tp-machine
                },
                axisX: axisXStyle(textColor),
                axisY: axisYStyle(textColor),
                drawDecimalY,
                drawDecimalX,
                doSideAxes: true,
                margins: PLOT_MARGINS,

                printAxisDigits: true,
                    printAxisXDigits,
                    printAxisYDigits,

                axisYLegend,
                axisXLegend,
                plotsCount_overrider: 1000,
                doPaintGridOnlyOnce: false,
                markerLine: pLineConfig(),
                brightenGrid: 0.3,
                xMin,
                xMax,
                yMin,
                yMax,
            });
            graph.chart.gmedia$.addClass('graph-media');
            //==================================================
            // \\// calls low tier api
            //==================================================

            setsGraphTpClasses(graph.chart);
            drawsActualForceOnTop(graph.chart);
        }
        //===================================================
        // \\// top tier painter which wraps low tier painter
        //===================================================


        function pLineConfig() {
            //a darker shade of P's color in the diagram, with the same hue,
            //so the line stands out from the graph's gray grid
            const P_LINE_SHADE = 0.75;
            const [red, green, blue, ...opacity] = topicColors_repo.bodyColor;
            const shade = value => Math.round(value * P_LINE_SHADE);
            return {
                markerLineStyle: {
                    'stroke-width': 2,
                    'stroke': sDomF.getFixedColor(
                        [shade(red), shade(green), shade(blue), ...opacity]
                    ),
                },
                abscissaIxValue: stdMod.qIndexFromPointPToGraphIndex(),
                //the line is drawn at P's own x, not at its column's
                abscissaX: stdMod.graphXOfPointP(),
                numberMarks: false,
            };
        }

        ///horizontal axis x pars, font, etc,
        function axisXStyle(textColor) {
            return {
                'font-size': '18px',
                fontShiftX: -12, //in media scale
                //the labels' tops are about 10 below the plot
                fontShiftY: +26,
                decimalDigits: 1,
                stroke: textColor,
                fill: textColor,
                'stroke-width': '0.2',
            };
        }

        function axisYStyle(textColor) {
            return {
                'font-size': '20px',
                //labels end this far left of the axis, so longer ones,
                //such as negative values, grow away from the plot; far
                //enough that the lowest y label and the first x label,
                //which meet at the bottom left corner, read as two labels
                fontShiftX: -21, //in media scale
                'text-anchor': 'end',
                fontShiftY: +5,
                decimalDigits: 1,
                stroke: textColor,
                fill: textColor,
                'stroke-width': '1',
            };
        }

        //==================================================
        // //\\ shows/hides graph container
        //==================================================
        //while the graph is hidden, the diagram gets its room, and the
        //legend, with Δt and the checkbox, goes below the diagram, unless
        //that leaves the diagram smaller than keeping it on the right
        function setsGraphVisible(isVisible) {
            container$().parentNode.classList.toggle('display-none', !isVisible);
            stdMod.prefersLegendBelowMedia = !isVisible;
        }
        //==================================================
        // \\// shows/hides graph container
        // \\// calls top tier api
        //==============================================
    }
    //===================================================
    // \\// top tier painter which wraps low tier painter
    // \\// instantiable graph
    //**************************************************
    //**************************************************


    ///===========================================
    /// appends graph CSS, once for all graphs
    ///===========================================
    function appendsGraphCSS() {
        if (GLOBAL_CSS_APPENDED) return;
        GLOBAL_CSS_APPENDED = true;
        globalCss.update(`
            .graph-container {
                position: relative;
                width   : 95%;
                left    : 2%;
                top     : 5px;
                z-index : 1100;
            }

            /* above the diagram's background image, which can reach below
               the diagram and over the legend, as the graph's container is */
            .show-graph {
                position    : relative;
                z-index     : 1100;
                display     : block;
                text-align  : center;
                font-size   : 14px;
                line-height : 14px;
                margin-top  : 8px;
                color       : var(--color-medium-grey);
                cursor      : pointer;
                user-select : none;
            }

            .show-graph input {
                vertical-align : middle;
                margin         : 0 4px 0 0;
                cursor         : pointer;
            }

            .graph-media {
                position: relative;
                border  : 2px solid var(--border-color);
                width   : 100%;
                left    : 0%;
                top     : 0%;
                background-color : rgba( 255,255,255,1 );
            }
        `,
            'graph-style'
        );
    }

    ///this thing is not dynamic (missed in design),
    ///but, colorThreadArray is accessible for reset
    ///dynamically,
    ///
    //this is just an example how to reset colors dynamically
    //in model_upcreate():
    //stdMod.graph.colorThreadArray[0] = sDomF.getFixedColor( 'force' );
    function defaultPlotColors() {
        let colorThreadArray = [
            sDomF.getFixedColor('force'),
            sDomF.getFixedColor('estimatedForceColor'),
        ];
        return colorThreadArray;
    }

    //the "Show graph" checkbox, above the graph, which stays when the graph
    //is hidden; returns the input
    function createsShowGraphCheckbox(parentDom$) {
        const label$ = $$.c('label')
            .addClass('show-graph')
            .to(parentDom$)
            .html('<input type="checkbox">Show graph');
        return label$().querySelector('input');
    }

    function createsGraphContainer(parentDom$) {
        const container$ = $$.div()
        .addClass('graph-container')
        .to($$.div().to(parentDom$)
                .addClass('graph-parent')
                //.css( 'position', 'absolute' )

                //:this data sets outer dimensions of the graph
                .css('width', '400px')
                .css('height', '230px')
                .css('top', '0')
                .css('left', '0')
                .css('z-index', '111111')
        );
        //creates low tier api
        const graph_dimX = 1000;  //innerWidth
        const graph_dimY = 580;   //innerHeight
        return { container$, graph_dimX, graph_dimY }
    }

    function graphAxisLegends(legendText, legendX, graph_dimX, graph_dimY) {
        const getFixedColor = sDomF.getFixedColor;
        const { left, right, top, bottom } = PLOT_MARGINS;
        const plotCenterX = left + (graph_dimX - left - right) / 2;
        const plotCenterY = top + (graph_dimY - top - bottom) / 2;

        //==================================================
        // //\\ calls api
        //==================================================
        var textColor      = 'var(--color-medium-grey)';
        var axisYLegend = [
            {
                //together, tobold hover-width and tostroke can be redundant
                text: '<text><tspan class="tofill tobold hover-width"' +
                            '>Force</tspan></text>',
                //runs upward along the left edge, centered on the plot;
                //x is the text's baseline, which its letters rise left of
                x: 42,
                y: plotCenterY,
                rotate: -90,
                style: {
                            'font-size': 28 + 'px',
                            'text-anchor': 'middle',
                            'fill': textColor,
                },
            },
            {	// chart title
                text: '<text><tspan class="tp-force tofill tobold hover-width"' +
                            //overrides tp machinery
                            ' style="fill:'+getFixedColor('force') + '; stroke:'+getFixedColor('force') + ';"' +
                            '>Actual</tspan>' +
                            '<tspan> and </tspan>' +

                            '<tspan class="tofill tobold hover-width"' +
                            //overrides tp machinery
                            ' style="fill:'+getFixedColor('estimatedForceColor') + '; stroke:' + getFixedColor('estimatedForceColor') + ';"' +
                            '>Estimated' +
                            '</tspan>' +

                            '<tspan> centripetal forces</tspan>' +
                            '</text>',
                x: plotCenterX,
                y: 40,
                style: {
                            'font-size': '30px',
                            'text-anchor': 'middle',
                            'fill': textColor,
                },
            },
        ];
        var axisXLegend = [
            {
                //x and y are from the plot's bottom right corner; the
                //baseline is low enough to clear the x labels
                text: legendText,
                x: legendX,
                y: 66,
                style: {
                            'font-size': '30px',
                            'stroke': textColor,
                            'fill': textColor,
                },
            },
        ];
        return { textColor, axisYLegend, axisXLegend, };
    }

    /**
     * Makes a particular graph plot highlight along with its
     * corresponding text.
     */
    ///this thing fails if not to synch it with mask,
    ///the unmasked indices must be the same as here:
    function setsGraphTpClasses(chart) {
        chart.plotIx2plotSvg.forEach((pl, pix) => {
            switch (pix) {
                case 0: pl && $$.$(pl).addClass('tp-force tostroke'); break;
            }
        });
    }

    ///moves the actual force plot just above the estimated force plot,
    ///so where they overlap, as in the limit, the actual force shows
    function drawsActualForceOnTop(chart) {
        const [actualPlot, estimatedPlot] = chart.plotIx2plotSvg;
        if (actualPlot && estimatedPlot &&
            estimatedPlot.nextSibling !== actualPlot) {
            estimatedPlot.after(actualPlot);
        }
    }
})();
