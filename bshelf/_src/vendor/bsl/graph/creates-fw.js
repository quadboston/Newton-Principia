(function(){

const {sn, $$, nsmethods, haz, nssvg, stripp} = window.b$l.nstree();
nsmethods.createsGraphFW = createsGraphFW;
let FW_ID_INDEX = 0;
return;


//functional class constructor
function createsGraphFW ( gwrap ){
    const {
        parent,
        svgWidthCssValue,
        svgHeightCssValue,
        dimX,   //svg inner width in svg-ViewBox
        dimY,   //svg inner height in svg-ViewBox
    } = gwrap;
    //auto-generates own cssid if missed
    let cssid = sn( 'cssid', gwrap, 'graph-fw-'+(FW_ID_INDEX++) );

    var fw_self = { gmedia$ : null, gridIsPainted : false };
    creates_svgDomEl();
    fw_self.gmedia$
        .css( 'z-index', 100 )
        .cls( cssid );
    var pix2psvg = fw_self.pix2psvg = [];
    ///sets externally accessible methods:
    fw_self.meth = {
        drawGraph,
        nonefyDom,
        changesInnerDimensions,
        resetsGraph : () => {},
    };
    ///placeholds externally accessible properties:
    fw_self.content = {
        yix2mask : [],
        xix2ycolumn : [],
        yix2color : [],
        yix2tpcls : [],
        style : {},
    };
    gwrap.fw = fw_self;
    return fw_self;

    function drawGraph(fargs){ let {
        //optional, if not set will be found,
        //does not find yMin, yMax for each
        //single function y(x), finds
        //only for an entire population of functions y(x),
        xMin,
        xMax,
        yMin,
        yMax,
        normalizePiecesByOwnYabsMax = true,
        //yRangeFromAverageY //todm a flage to
        //set meaningful y-max,

        //optional, restricts data arrays:
        //ignores abscissas out of
        //prescribed range
        xRangeFilter,
        drawDecimalY,
        drawDecimalX,
        doSideAxes,
        printAxisDigits,
            printAxisXDigits,
            printAxisYDigits,
        //optional, set to default if missed,
        //API is as in default below
        axisX,
        //optional, set to default if missed,
        //API is as in default below
        axisY,
        axisYLegend,
        axisXLegend,
        title,

        //drawAllAxes,
        //todm what is this?
        //plotsCount = 1000,

        plotsPars,  //curveLabels
        doTruncateOutOfRangeY,
        doPaintGridOnlyOnce,
        toolLineConfig,
        brightenGrid,
    } = stripp( fargs );
        if( !doSideAxes )
            ccc( "***** DO SET doSideAxes TO false in calls" );
        const gcontent = fw_self.content;
        const xix2ycolumn = gcontent.xix2ycolumn;
        const graphlen = xix2ycolumn.length;
        if( graphlen === 0 ) return;

        const yix2mask = gcontent.yix2mask;
        const yix2color = gcontent.yix2color;
        const pstyle = gcontent.style;

        //==================================
        // //\\ sets defaults if missed
        // //\\ sets default mask
        //==================================
        if( yix2mask.length === 0 ){
            ////if no mask, draws all
            const graphlen = xix2ycolumn.length;
            for( let ix=0; ix<graphlen; ix++ ){
                if( xix2ycolumn[ix] ){
                    xix2ycolumn[ix].y.forEach( (v,ix) => {
                        yix2mask[ix] = true;
                    });
                    break;
                }
            }
        }
        //==================================
        // \\// sets default mask
        //==================================

        //==================================
        // //\\ sets default black color
        //==================================
        if( yix2color.length === 0 ){
            ////if no colors, draws black
            for( let ix=0; ix<graphlen; ix++ ){
                if( xix2ycolumn[ix] ){
                    xix2ycolumn[ix].y.forEach( (v,ix) => {
                        yix2color[ix] = 'rgb(0.0.0)';
                    });
                    break;
                }
            }
        }
        //==================================
        // \\// sets default black color
        // \\// sets defaults if missed
        //==================================

        //==================================
        // //\\ prepares empty media
        //==================================
        fw_self.gmedia$.css( 'display', 'block' );
        if( !doPaintGridOnlyOnce || !fw_self.gridIsPainted ){
            //perhaps too expensive ... we already do
            //reattach plots later, but not
            //preserve grid yet .. but grid is a
            //hell expesive ... plot is nothing,
            fw_self.gmedia$.html( '' );
        }
        //==================================
        // \\// prepares empty media
        //==================================

        //----------------------------------------
        // //\\ autosets x and y ranges preventing
        //      x and y to go outside dimX, dimY
        //----------------------------------------
        var rangeX;
        var find_xMin = typeof xMin === 'undefined';
        var find_xMax = typeof xMax === 'undefined';
        var find_yMin = typeof yMin === 'undefined';
        var find_yMax = typeof yMax === 'undefined';
        var find_y    = find_yMin || find_yMax;
        var doFind    = find_xMin || find_xMax || find_y;
        if( doFind ) {
            xix2ycolumn.forEach( (ycol,pix) => {
                //"undefined", null, '' skipped
                if( !ycol ) return;
                if( find_xMin ) {
                    if( typeof xMin === 'undefined' ) {
                        xMin = ycol.x;
                    }
                }
                if( find_xMax ) {
                    if( typeof xMax === 'undefined' ) {
                        xMax = ycol.x;
                    }
                }
                if( find_xMin && xMin > ycol.x ) {
                    xMin = ycol.x;
                }
                if( find_xMax && xMax < ycol.x ) {
                    xMax = ycol.x;
                }
                //==================================
                // //\\ makes norming along
                //      all pieces in the plot
                //==================================
                if( !ycol.skipPoint ){
                    if( find_yMin ) {
                        if( typeof yMin === 'undefined' ) {
                            yMin = ycol.y[0];
                        }
                    }
                    if( find_yMax ) {
                        if( typeof yMax === 'undefined' ) {
                            yMax = ycol.y[0];
                        }
                    }
                    if( find_y ) {
                        ycol.y.forEach( (pointY,yix) => {
                            if( yix2mask && !yix2mask[yix] ) return;
                            if( find_yMin && yMin > pointY ) {
                                yMin = pointY;
                            }
                            if( find_yMax && yMax < pointY ) {
                                yMax = pointY;
                            }
                        });
                    }
                    //==================================
                    // \\// makes norming along
                    //==================================
                }
            });
        }
        if( typeof yMin === 'undefined' ) return; //bs of empty array
        //todm patch
        var rangeX = xMax - xMin;

        var rangeY = yMax - yMin;
        var SMALLNESS = 1e-150;
        if( Math.abs( rangeX ) < SMALLNESS ) {
            rangeX =  rangeX < 0 ? -SMALLNESS : SMALLNESS;
            xMax = xMin + rangeX;
        }

        //==================================
        // //\\ makes norming along
        //      all pieces in the plots
        //==================================
        if( Math.abs( rangeY ) < SMALLNESS ) {
            rangeY =  rangeY < 0 ? -SMALLNESS : SMALLNESS;
            yMax = yMin + rangeY;
        }
        //==================================
        // \\// makes norming along
        // \\// autosets x and y ranges preventing
        //----------------------------------------

        if( doSideAxes ) {
            //shrinks graph area to leave space for axes
            //todom rethink and explain
            var SHRINK_RATIO = 0.2;
            var marginY = dimY * SHRINK_RATIO / 2;
            var marginX = dimX * SHRINK_RATIO / 2;
            var dimY_withMarg = dimY - marginY*2;
            var dimX_withMarg = dimX - marginX*2;


            //====================================
            // //\\ draw all axes
            //====================================
            /*
            //if( drawAllAxes ) {
                ////possibly decreases available plotsCount
                ////from available
                ////graph container width
                var extraAxisWidth = marginX/2 * (plotsCount-1);
                if( extraAxisWidth > dimX_withMarg/2 ) {
                    plotsCount = Math.floor(
                        (dimX_withMarg/2) / (marginX/2) + 1 );
                    extraAxisWidth = marginX/2 * (plotsCount-1);
                }
                dimX_withMarg -= extraAxisWidth;
            //}
            */
            //====================================
            // \\// draw all axes
            //====================================
        } else {
            var marginY = 0;
            var marginX = 0;
            var dimY_withMarg = dimY;
            var dimX_withMarg = dimX;
        }

        //==================================================
        // //\\ converts xix2ycolumn to polylines
        //==================================================
        const piecewised_polylines = [];
        const branchesEndIx = [];
        xix2ycolumn.forEach( (ycol,pix) => {
            //"undefined", null, '' skipped
            if( !ycol || ycol.skipPoint ) return;
            var x = ycol.x;
            if( xRangeFilter ) {
                if( x < xRangeFilter.min ) return;
                if( x > xRangeFilter.max ) return;
            }
            ycol.y.forEach( (pointY,yix) => {
                if( typeof branchesEndIx[yix] === 'undefined' ){
                    branchesEndIx[yix] = -2;
                }
                if( typeof piecewised_polylines[yix] === 'undefined' ){
                    piecewised_polylines[yix] = [];
                }
                //creates gaps in polylines array
                if( !yix2mask[yix] || pointY === null ) return;

                //if( plotCurvesCount <= yix ) return;
                if( doTruncateOutOfRangeY &&
                    ( pointY < yMin || pointY > yMax ) ) {
                    return;
                }
                const piecesY = piecewised_polylines[yix];
                if( branchesEndIx[yix]+1 < pix ){
                    ////there is a gap,
                    ////we start a new piece, the former piece
                    ////no longer changes,
                    piecesY.push([]);
                }
                const pLen1 = piecesY.length-1;

                //makes holes in array:
                piecesY[pLen1] = piecesY[pLen1] || [];
                piecesY[pLen1].push( [ x, pointY ] );
                branchesEndIx[yix] = pix;
            });
        });
        //==================================================
        // \\// converts xix2ycolumn to polylines
        //==================================================
        if( !fw_self.gridIsPainted ) {
            nsmethods.drawGrid8Axes({
                fw_self,
                marginX,
                marginY,
                printAxisDigits,

                printAxisXDigits,
                printAxisYDigits,

                drawDecimalX,
                drawDecimalY,
                rangeY,
                rangeX,
                axisX,
                axisY,
                yMax,
                yMin,
                xMax,
                xMin,
                dimX_withMarg,
                dimY_withMarg,

                //drawAllAxes, //flag and its params
                //    plotsCount,
                brightenGrid,
            });
            nsmethods.drawGraphLegend({
                fw_self,
                axisXLegend,
                axisYLegend,
                dimX_withMarg,
                marginX,
                dimY_withMarg,
                marginY,
            });
            if( doPaintGridOnlyOnce ) {
                fw_self.gridIsPainted = true;
            }
        }
        // //\\ normalizes piecewised_polylines
        piecewised_polylines.forEach( (piecesY, yix) => {
            if( !piecesY ) return;
            piecesY.forEach( pivots => {
                let len = pivots.length;
                if( !pivots || !len ) return;
                {
                    if( normalizePiecesByOwnYabsMax ){
                        ////collects yabsMax
                        var yabsMax = -1;
                        //finds max abs
                        for( var ix=0; ix<len; ix++){
                            const abs = Math.abs( pivots[ix][1] );
                            if( yabsMax < abs ){
                                yabsMax = abs;
                            }
                        }
                        yabsMax = yabsMax === 0 ? 1 : yabsMax;
                    }
                    for( var ix=0; ix<len; ix++){
                        let y = pivots[ix][1];
                        const x = pivots[ix][0];
                        if( normalizePiecesByOwnYabsMax ){
                            y /= yabsMax;
                        }
                        //converts x,y to graph context:
                        const mediaY = marginY + dimY_withMarg -
                            ( y - yMin ) / rangeY * dimY_withMarg;
                        const mediaX = marginX +
                            ( x - xMin) / rangeX * dimX_withMarg;
                        pivots[ix] = [mediaX, mediaY];
                    }
                }
            });
        });
        // \\// normalizes piecewised_polylines

        //======================================================
        // //\\ draws svg-plots from polylines
        //======================================================
        //at fixed level of column at x, polyline is a set
        //of piecesY "divided by gaps along x array".
        //and piecesY have common index with yix2color and
        //with plotsPars,
        let gMedia = fw_self.gmedia$();
        piecewised_polylines.forEach( (piecesY, yix) => {
            if( !piecesY ) return;
            const yix2tpcls = gcontent.yix2tpcls;
            piecesY.forEach( pivots => {
                if( !pivots ) return;
                var effStyle = Object.assign( {}, pstyle );
                effStyle.stroke = yix2color[ yix ];
                var plotStyle =
                    haz( plotsPars && plotsPars[yix], 'plotStyle');
                if( plotStyle ) {
                    Object.assign( effStyle, plotStyle );
                }
                let svg = haz( pivots, 'svg' );
                svg = pivots.svg = nssvg.polyline({
                    svgel: svg,
                    pivots,
                    parent: gMedia,
                    style: effStyle,
                });
                //hoverizing
                let csscls =
                    (plotsPars && haz( plotsPars[yix], 'class' )) ||
                    yix2tpcls[yix] || '';
                if( csscls ){
                    $$.$( svg )
                        .addClass( csscls + ' hover-width tostroke');
                }
            }); //pieceY loop
        }); //piecesY loop
        //======================================================
        // \\// draws svg-plots from polylines
        //======================================================

        //======================================================
        // //\\ user plotPars to legens and more
        //======================================================
        if( plotsPars ){
            ////prints curveLabels
            const yix2tpcls = gcontent.yix2tpcls;
            plotsPars.forEach( (pp,pwp_yix) => {
                ////extracts curveLabels
                var plot_pieces = piecewised_polylines[pwp_yix];
                //occasionally and conveniently there can
                //be more labels, just skip them:
                if( !plot_pieces ) return;
                plot_pieces.forEach( (piece, pi_ix ) => {
                    var xIndex = Math.floor(
                        ( piece.length - 0.001 ) * pp.fraqX );
                    xIndex = Math.min( piece.length-1, xIndex );
                    var [ mediaX, mediaY ] = piece[ xIndex ];

                    let txtarg = {
                        svgel: !doPaintGridOnlyOnce ?
                            null : haz( pp, 'svgTextEl' ),
                        innerHTML: pp.pcaption,
                        x: mediaX + pp.fontShiftX,
                        y: mediaY + pp.fontShiftY,
                        parent: fw_self.gmedia$(),
                        style: Object.assign( {
                                    stroke: yix2color[ pwp_yix ],
                                    fill: yix2color[ pwp_yix ],
                                },
                                pp.style
                                ),
                    };
                    //hoverizing
                    let csscls =
                        haz( pp, 'class' ) ||
                        yix2tpcls[pwp_yix] ||
                        '';
                    if( csscls ){
                        //here is a default 'tobold' flag is added,
                        //tobold is a hard-coded defaut flag here,
                        txtarg['class'] =
                            csscls + ' hover-width tostroke tobold';
                    }
                    pp.svgTextEl = nssvg.printTextInnerHTML(txtarg);
                });
            });
        }
        //======================================================
        // \\// user plotPars to legens and more
        //======================================================

        if( toolLineConfig ) {
            nsmethods.drawToolline({
                polylines: piecewised_polylines[0],
                plotsPars, //curveLabels
                fw_self,
                xix2ycolumn,

                yix2color,
                marginX,
                marginY,

                rangeY,
                rangeX,

                yMax,
                yMin,
                xMax,
                xMin,

                dimB : dimY_withMarg,
                dimA : dimX_withMarg,
                toollineStyle : toolLineConfig.toollineStyle,
                abscissaIxValue : toolLineConfig.abscissaIxValue,
                numberMarks : toolLineConfig.numberMarks,
            });
        }
        return;
    }

    //==================================================
    // //\\ builds svg-graph-container
    //==================================================
    function creates_svgDomEl(){
        var g$ = fw_self.gmedia$ = $$.svg()
            .to( parent )
            .addClass( 'graph-box-svg' )
            ;
        if( typeof svgWidthCssValue !== 'undefined' ) {
            g$.css( 'width', svgWidthCssValue );
        }
        if( typeof svgHeightCssValue !== 'undefined' ) {
            g$.css( 'height', svgHeightCssValue );
        }
        g$.aNS(
            'viewBox', '0 0 ' +
            dimX + ' ' +
            dimY
        );
        g$.aNS( 'preserveAspectRatio', "xMidYMid meet" );
    }
    //==================================================
    // \\// builds svg-graph-container
    //==================================================

    ///==========================================
    /// resizing helper
    ///==========================================
    function changesInnerDimensions({
        dimXnew,
        dimYnew,
    }){
        dimX = dimXnew;
        dimY = dimYnew;
        ///secures the case if no media yet exists
        var gm$ = haz( fw_self, 'gmedia$' );
        if( gm$ ) {
            gm$.aNS( 'viewBox', '0 0 ' +
                        dimXnew.toFixed() + ' ' + dimYnew.toFixed() );
        }
    }

    ///==========================================
    /// cleanup helper
    ///==========================================
    function nonefyDom(){
        fw_self.gmedia$ && fw_self.gmedia$.css( 'display', 'none' );
    }
}
})();