// The orbit lemmas' graph of the actual and estimated forces against the
// distance from the force, with a checkbox to hide it.
(function () {
    const { $$, sDomF, nsmethods, stdMod, sconf, topicColors_repo,
          userOptions, wrkwin, }
        = window.b$l.apptree({ stdModExportList: { createsGraph, }, });
    //the graph's viewBox
    const WIDTH = 1000;
    const HEIGHT = 580;
    //the space around the plot: the left side holds the y labels, up to 7
    //characters, and the upright "Force" label; the bottom holds the x labels
    //and, below them, the x-axis title; the top holds the chart title
    const PLOT_MARGINS = { left: 146, right: 60, top: 58, bottom: 84 };
    const TEXT_COLOR = 'var(--color-medium-grey)';
    const X_LABELS = {
        offsetX: -12,
        //the labels' tops are about 10 below the plot
        offsetY: 26,
        minDecimals: 1,
        style: {
            'font-size': '18px',
            'font-weight': 'normal',
            'stroke-width': '0.2',
            stroke: TEXT_COLOR,
            fill: TEXT_COLOR,
        },
    };
    const Y_LABELS = {
        //labels end this far left of the axis, so longer ones, such as
        //negative values, grow away from the plot; far enough that the
        //lowest y label and the first x label, which meet at the bottom left
        //corner, read as two labels
        offsetX: -21,
        offsetY: 5,
        minDecimals: 1,
        style: {
            'font-size': '20px',
            'font-weight': 'normal',
            'stroke-width': '1',
            stroke: TEXT_COLOR,
            fill: TEXT_COLOR,
            'text-anchor': 'end',
        },
    };
    return;


    //Creates the checkbox and the graph at the end of parent$. Before each
    //call to drawsGraph, these must be set on the returned object:
    //  columns: [{ x, y: [actual force, estimated force] }, ...]; see
    //      drawsChart in chart.js
    //  shownPlots: [shows actual force, shows estimated force]
    function createsGraph(parent$) {
        const showGraph = createsShowGraphCheckbox(parent$);
        const graphParent$ = $$.create('div').addClass('graph-parent').to(parent$);
        const chart = nsmethods.createsChart({
            parent$: $$.create('div').addClass('graph-container').to(graphParent$),
            width: WIDTH,
            height: HEIGHT,
            margins: PLOT_MARGINS,
        });
        chart.svg$.addClass('graph-media');

        showGraph.checked = userOptions.showingGraph();
        setsGraphVisible(showGraph.checked);
        showGraph.addEventListener('change', () => {
            userOptions.storesShowingGraph(showGraph.checked);
            setsGraphVisible(showGraph.checked);
            wrkwin.laysOutPage();
        });

        const actualColor = sDomF.getFixedColor('force');
        const estimatedColor = sDomF.getFixedColor('estimatedForceColor');
        const titles = createsTitles(actualColor, estimatedColor);
        const markerLineStyle = createsMarkerLineStyle();
        const graph = { drawsGraph, columns: [], shownPlots: [true, true] };
        return graph;


        //ranges: { xMin, xMax, yMin, yMax }; each is optional
        function drawsGraph(ranges) {
            const [showsActual, showsEstimated] = graph.shownPlots;
            chart.drawsChart({
                ...ranges,
                columns: graph.columns,
                plots: [
                    {
                        color: actualColor,
                        //highlights the plot along with the text about
                        //the force
                        cssClass: 'tp-force tostroke',
                        isShown: showsActual,
                    },
                    { color: estimatedColor, isShown: showsEstimated },
                ],
                xLabels: X_LABELS,
                yLabels: Y_LABELS,
                gridOpacity: 0.3,
                titles,
                markerLine: {
                    x: stdMod.graphXOfPointP(),
                    style: markerLineStyle,
                },
            });
        }

        //while the graph is hidden, the diagram gets its room, and the
        //legend, with Δt and the checkbox, goes below the diagram, unless
        //that leaves the diagram smaller than keeping it on the right
        function setsGraphVisible(isVisible) {
            graphParent$().classList.toggle('display-none', !isVisible);
            stdMod.prefersLegendBelowMedia = !isVisible;
        }
    }


    //the checkbox is above the graph, and stays when the graph is hidden;
    //returns the input
    function createsShowGraphCheckbox(parent$) {
        const label$ = $$.create('label')
            .addClass('show-graph')
            .to(parent$)
            .html('<input type="checkbox">Show graph');
        return label$().querySelector('input');
    }


    function createsTitles(actualColor, estimatedColor) {
        const { left, right, top, bottom } = PLOT_MARGINS;
        const plotCenterX = (left + WIDTH - right) / 2;
        const plotCenterY = (top + HEIGHT - bottom) / 2;
        const colorStyle = color => `style="fill:${color}; stroke:${color};"`;
        return [
            {
                html: '<tspan class="tofill tobold hover-width">Force</tspan>',
                //runs upward along the left edge, centered on the plot;
                //x is the text's baseline, which its letters rise left of
                x: 42,
                y: plotCenterY,
                rotate: -90,
                style: {
                    'font-size': '28px',
                    'text-anchor': 'middle',
                    fill: TEXT_COLOR,
                },
            },
            {
                //the colors are inline to override those of the topics
                html:
                    '<tspan class="tp-force tofill tobold hover-width" ' +
                        `${colorStyle(actualColor)}>Actual</tspan>` +
                    '<tspan> and </tspan>' +
                    '<tspan class="tofill tobold hover-width" ' +
                        `${colorStyle(estimatedColor)}>Estimated</tspan>` +
                    '<tspan> centripetal forces</tspan>',
                x: plotCenterX,
                y: 40,
                style: {
                    'font-size': '30px',
                    'text-anchor': 'middle',
                    fill: TEXT_COLOR,
                },
            },
            {
                html: sconf.GRAPH_X_TITLE || 'Distance from force (SP)',
                x: 380,
                //low enough to clear the x labels
                y: 562,
                style: {
                    'font-size': '30px',
                    stroke: TEXT_COLOR,
                    fill: TEXT_COLOR,
                },
            },
        ];
    }


    //a darker shade of P's color in the diagram, with the same hue, so the
    //line stands out from the graph's gray grid
    function createsMarkerLineStyle() {
        const SHADE = 0.75;
        const [red, green, blue, ...opacity] = topicColors_repo.bodyColor;
        const [darkRed, darkGreen, darkBlue] =
            [red, green, blue].map(value => Math.round(value * SHADE));
        return {
            'stroke-width': 2,
            stroke: sDomF.getFixedColor(
                [darkRed, darkGreen, darkBlue, ...opacity]),
        };
    }
})();
