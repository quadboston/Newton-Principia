// Creates a lemma graph: a wrapper over the bsl chart
// (nsmethods.createsChart) which adds the lemma's
// legends, plot colors, and CSS.
// Any number of graphs can be created.

(function () {
    const { $$, sDomF, nsmethods, globalCss, stdMod, topicColors_repo,
          userOptions, wrkwin, }
        = window.b$l.apptree({ stdModExportList: { createsGraph, }, });
    let cssIsAdded = false;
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
        customXTitle,
    }) {
        const graph = {};
        const plotColors = defaultPlotColors();

        //===========================================
        // //\\ fills graph object
        //===========================================
        //exports painter
        graph.drawsGraph = drawsGraph;
        graph.setsGraphVisible = setsGraphVisible;
        const showGraph = createsShowGraphCheckbox(parentDom$);
        ///creates graph dom container
        const { container$, chartWidth, chartHeight } =
            createsGraphContainer(parentDom$);
        ///creates low tier api
        graph.chart = nsmethods.createsChart({
            parent: container$,
            chartWidth: chartWidth,
            chartHeight: chartHeight,
        });
        //===========================================
        // \\// fills graph object
        //===========================================

        showGraph.checked = userOptions.showingGraph();
        setsGraphVisible(showGraph.checked);
        showGraph.addEventListener('change', () => {
            userOptions.storesShowingGraph(showGraph.checked);
            setsGraphVisible(showGraph.checked);
            wrkwin.laysOutPage();
        });

        addsGraphCss();
        return graph;


        //===================================================
        // //\\ top tier painter which wraps low tier painter
        //===================================================
        function drawsGraph({
            xMin,
            xMax,
            yMin,
            yMax,
        }) {
            const { xTitle, xTitleX } = customXTitle ?
                customXTitle() :
                { xTitle: 'Distance from force (SP)', xTitleX: -560 };
            const { textColor, yTitles, xTitles, } =
                chartTitles(xTitle, xTitleX, chartWidth, chartHeight);
            //==================================================
            // //\\ calls api
            // //\\ calls low tier api
            //==================================================
            graph.chart.drawsChart({
                //first array mast be enabled
                shownPlots: graph.shownPlots,
                columns: graph.columns,
                plotColors,
                xLabels: xLabelStyle(textColor),
                yLabels: yLabelStyle(textColor),
                margins: PLOT_MARGINS,
                yTitles,
                xTitles,
                markerLine: markerLineOfP(),
                gridOpacity: 0.3,
                xMin,
                xMax,
                yMin,
                yMax,
            });
            graph.chart.svg$.addClass('graph-media');
            //==================================================
            // \\// calls low tier api
            //==================================================

            setsTopicClasses(graph.chart);
            drawsActualForceOnTop(graph.chart);
        }
        //===================================================
        // \\// top tier painter which wraps low tier painter
        //===================================================


        function markerLineOfP() {
            //a darker shade of P's color in the diagram, with the same hue,
            //so the line stands out from the graph's gray grid
            const P_LINE_SHADE = 0.75;
            const [red, green, blue, ...opacity] = topicColors_repo.bodyColor;
            const shade = value => Math.round(value * P_LINE_SHADE);
            return {
                lineStyle: {
                    'stroke-width': 2,
                    'stroke': sDomF.getFixedColor(
                        [shade(red), shade(green), shade(blue), ...opacity]
                    ),
                },
                columnIndex: stdMod.qIndexFromPointPToGraphIndex(),
                //the line is drawn at P's own x, not at its column's
                valueX: stdMod.graphXOfPointP(),
            };
        }

        ///horizontal axis x pars, font, etc,
        function xLabelStyle(textColor) {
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

        function yLabelStyle(textColor) {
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
    function addsGraphCss() {
        if (cssIsAdded) return;
        cssIsAdded = true;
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

    function defaultPlotColors() {
        const plotColors = [
            sDomF.getFixedColor('force'),
            sDomF.getFixedColor('estimatedForceColor'),
        ];
        return plotColors;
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
                //:this data sets outer dimensions of the graph
                .css('width', '400px')
                .css('height', '230px')
        );
        //creates low tier api
        const chartWidth = 1000;  //innerWidth
        const chartHeight = 580;   //innerHeight
        return { container$, chartWidth, chartHeight }
    }

    function chartTitles(xTitle, xTitleX, chartWidth, chartHeight) {
        const getFixedColor = sDomF.getFixedColor;
        const { left, right, top, bottom } = PLOT_MARGINS;
        const plotCenterX = left + (chartWidth - left - right) / 2;
        const plotCenterY = top + (chartHeight - top - bottom) / 2;

        //==================================================
        // //\\ calls api
        //==================================================
        const textColor      = 'var(--color-medium-grey)';
        const yTitles = [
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
        const xTitles = [
            {
                //x and y are from the plot's bottom right corner; the
                //baseline is low enough to clear the x labels
                text: xTitle,
                x: xTitleX,
                y: 66,
                style: {
                            'font-size': '30px',
                            'stroke': textColor,
                            'fill': textColor,
                },
            },
        ];
        return { textColor, yTitles, xTitles, };
    }

    /**
     * Makes a particular graph plot highlight along with its
     * corresponding text.
     */
    ///this thing fails if not to synch it with mask,
    ///the unmasked indices must be the same as here:
    function setsTopicClasses(chart) {
        chart.plotSvgs.forEach((pl, pix) => {
            switch (pix) {
                case 0: pl && $$.$(pl).addClass('tp-force tostroke'); break;
            }
        });
    }

    ///moves the actual force plot just above the estimated force plot,
    ///so where they overlap, as in the limit, the actual force shows
    function drawsActualForceOnTop(chart) {
        const [actualPlot, estimatedPlot] = chart.plotSvgs;
        if (actualPlot && estimatedPlot &&
            estimatedPlot.nextSibling !== actualPlot) {
            estimatedPlot.after(actualPlot);
        }
    }
})();
