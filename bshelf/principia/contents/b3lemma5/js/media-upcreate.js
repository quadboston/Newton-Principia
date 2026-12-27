( function() {
    var {
        ns, sn, $$, nssvg, has, haff,
        sconf, ssF, ssD, sDomF, tprepo,
        rg, amode, stdMod, toreg,
    } = window.b$l.atree({
        setModule, //delayed till mods loaded
        stdModList : //delayed till mods loaded
        {
        },
    });
    var pos2pointy;
    var ellipseColor;
    var balanceParColor;
    return;


    function setModule (){
        stdMod.media_upcreate   = media_upcreate;
        pos2pointy              = ssF.pos2pointy;
    }

    //=========================================================
    // //\\ updates and creates media
    //=========================================================
    ///a candidate for replacement with
    ///media_upcreate___before_basic
    function media_upcreate()
    {
        if( !ssF.mediaModelInitialized ) {
            ////note: it may create for all theoreons, not only for current
            ns.haff( stdMod, 'creates_mlegend' );
        }
        createMedia0updateMediaAUX();
        if( ssF.mediaModelInitialized ) {
            stdMod.lemmaD8D && stdMod.lemmaD8D.updateAllDecPoints();
        } else {
            $$.q( '.change-model-data-button' )
              .html( "function" )
              ;
        }
        /*
        //todom this has been removed, but not proofread
        if( has( stdMod, 'updates_mainLegend' ) ){
            stdMod.updates_mainLegend();
        } else {
            const ml = rg.mainlegend;
            const mleg = ml[amode.studystep] || ml['_-id'];
            haff( mleg, 'updates_mainLegend' );
        }
        */
        haff( rg.mainlegend[amode.studystep], 'updates_mainLegend' );

        ssF.mediaModelInitialized = true;
    }
    //=========================================================
    // \\// updates and creates media
    //=========================================================


    //=========================================================
    // //\\ updater helper
    //=========================================================
    function createMedia0updateMediaAUX()
    {
        var pictureLeft = rg.USER_TOUCHED_SCREEN;
        //-------------------------------------------------
        // //\\ colors
        //-------------------------------------------------
        var wwfc        = tprepo;
        var arr2rgba    = ns.arr2rgba;
        var wwex        = wwfc[ "experimental" ];
        var wwap        = wwfc[ "approximator" ];
        var givenColor  = ssD.givenColor = arr2rgba( wwfc[ "given" ] ) || 'rgba(0,0,0,1)';
        var experColor  = ssD.experColor = arr2rgba( wwex ) || 'rgba(0,0,255,1)';
        //var experColorOpaq = ssD.experColorOpaq = arr2rgba( [ wwex[0], wwex[1], wwex[2] ] );
        //var approxColorOpaq = ssD.approxColorOpaq = arr2rgba( [ wwap[0], wwap[1], wwap[2] ] );
        var approxColor = ssD.approxColor = arr2rgba( wwap );
        //-------------------------------------------------
        // \\// colors
        //-------------------------------------------------



        //-------------------------------------------------
        // //\\ paints axis x
        //      only once? ... no we cannot, user can move origin ...
        //-------------------------------------------------
        ( function () {
            var modpos2medpos = ssF.modpos2medpos;
            toreg( "abscissa" );
            rg.abscissa.svgel = nssvg.polyline({
                svgel   : rg.abscissa.svgel,
                stroke  : 'black',
                parent  : stdMod.medScene,
                pivots  : [ modpos2medpos([-1,0]), modpos2medpos([5,0]) ],
                'stroke-width' : 1,
            });
        })();
        //-------------------------------------------------
        // \\// paints axis x
        //-------------------------------------------------



        //-------------------------------------------------
        // //\\ paints original experimental-curve
        //-------------------------------------------------
        drawCurveFromDividedDifferences = ( function() {
            var dd = rg.experimental.expFunction;
            var modpos2medpos = ssF.modpos2medpos;
            return function( x ) {
                 return modpos2medpos([ x, dd(x) ]); };
        })();
        rg.experimental.svg = ns.svg.curve({
            stepsCount      : 120,
            start           : -0.2,
            step            : 0.05,
            curve           : drawCurveFromDividedDifferences,
            stroke          : givenColor,
            "stroke-width"  : 2,
            svgel           : rg.experimental.svg,
            dontClose       : true,
            parent          : stdMod.medScene,
        });
        $$.$(rg.experimental.svg).addClass( 'tostroke thickable tp-given' );
        //-------------------------------------------------
        // \\// paints original experimental-curve
        //-------------------------------------------------



        //-------------------------------------------------
        // //\\ paints approximator curve
        //-------------------------------------------------
        drawCurveFromDividedDifferences_A = ( function() {
            var dd = rg.approximator_curve.dividedDifferences.calculate_polynomial;
            var modpos2medpos = ssF.modpos2medpos;
            return function( x ) { return modpos2medpos([ x, dd(x) ]); };
        })();
        rg.approximator_curve.svg = ns.svg.curve({
            stepsCount      : 120,
            start           : -0.2,
            step            : 0.05,
            curve           : drawCurveFromDividedDifferences_A,
            stroke          : approxColor,
            "stroke-width"  : 2,
            svgel           : rg.approximator_curve.svg,
            dontClose       : true,
            parent          : stdMod.medScene,
        });
        $$.$(rg.approximator_curve.svg).addClass( 'tostroke thickable tp-approximator' );
        //-------------------------------------------------
        // \\// paints approximator curve
        //-------------------------------------------------


        //-------------------------------------------------
        // //\\ adds to points their media position
        //      and sets point's color
        //-------------------------------------------------
        Object.keys( sconf.point_rgn2rgx ).forEach( l5key => {
            var point = sconf.point_rgn2rgx[ l5key ];
            point.pointWrap.pcolor = point.ptype === 'approximator' ?
                                                      approxColor : experColor;
            if( l5key !== 'O' ) {
                point.pointWrap.doPaintPname = true;
            }
            pn2mp( l5key );
        });
        //-------------------------------------------------
        // \\// adds to points their media position
        //-------------------------------------------------


        //-----------------------------------------------
        // //\\ draws vertical lines and points
        //      and adds methods to point
        //-----------------------------------------------
        sconf.basePairs.forEach( (bpair,pix) => {
            var x = bpair[0];
            var y = bpair[1];
            var pcolor = x.pointWrap.pcolor;
            var ptype = x.ptype;
            var handleR = 10;
            var m = rg.m.value;
            const lineId = x.l5key + '-' + y.l5key;
            const line = sn( lineId, rg );
            Object.assign( line, {
                rgn: lineId,
                pivots: [rg[ x.l5key ], rg[ y.l5key ]],
                cssClass:'tostroke thickable tp-' + ptype,
                'stroke-width': 2,
                stroke: pcolor,
            });
            ssF.pivots_2_svgLineInRg( line );
            line.svgel.style.display =
                 m <= pix && ptype === 'experimental' ?  'none' : 'block';

            ///placed over above line
            pos2pointy(
                x.l5key,
                {
                    //tpclass       : ptype,

                    cssClass        : 'tostroke thickable',
                    'stroke'        : pcolor,
                    'fill'          : 'white',
                    'stroke-width'  : 2,
                    r               : handleR,
                }
            );
            rg[ x.l5key ].svgel.style.display =
                 m <= pix && ptype === 'experimental' ?  'none' : 'block';
            ///paints latin letters for points
            if( x.pointWrap.doPaintPname && pictureLeft ) {
                x.pointWrap.pnameLabelsvg = ns.svg.printText({
                    text : x.l5key,
                    stroke : pcolor,
                    fill : pcolor,
                    "stroke-width" : 2,
                    svgel : x.pointWrap.pnameLabelsvg,
                    parent : stdMod.medScene,
                    x : x.pointWrap.medpos[0]-12,
                    y : x.pointWrap.medpos[1]+60,
                    style : { 'font-size' : '50px' },
                });
                x.pointWrap.pnameLabelsvg.style.display =
                     m <= pix && ptype === 'experimental' ?  'none' : 'block';
            }

            ///placed over above line
            pos2pointy(
                y.l5key,
                {
                    //todm these fail ... why? ...
                    //??? remove tpfill to disable tp
                    //tpclass         : ptype,

                    cssClass        : 'tostroke thickable',
                    'stroke'        : pcolor,
                    'fill'          : pcolor,
                    //'fill'          : ptype === 'experimental' ? experColorOpaq : approxColor,
                    'stroke-width'  : 2,
                    r               : handleR,
                }
            );
            rg[ y.l5key ].svgel.style.display =
                 m <= pix && ptype === 'experimental' ?  'none' : 'block';


            ///paints latin letters for points
            if( y.pointWrap.doPaintPname && pictureLeft ) {
                y.pointWrap.pnameLabelsvg = ns.svg.printText({
                    text : y.l5key,
                    stroke : pcolor,
                    fill : pcolor,
                    "stroke-width" : 2,
                    svgel : y.pointWrap.pnameLabelsvg,
                    parent : stdMod.medScene,
                    x : y.pointWrap.medpos[0]-12,
                    y : y.pointWrap.medpos[1]-20,
                    style : { 'font-size' : '50px' },
                });
                y.pointWrap.pnameLabelsvg.style.display =
                     m <= pix && ptype === 'experimental' ?  'none' : 'block';
            }

            //-------------------------------------------------
            // //\\ adds methods to single base point only once
            //-------------------------------------------------
            ///attaches updater right to the point G to ease
            ///this function lookup right from dragger-of-G
            if( !has( rg[ x.l5key ], 'model8media_upcreate' )) {
                var pointWrap = rg[ x.l5key ];
                pointWrap.model8media_upcreate = function() {
                    stdMod.model8media_upcreate();
                }
                ///for slider
                pointWrap.pos2value = function( newPos )
                {
                    var posX = newPos[ 0 ];
                    x.pos[0] = posX;
                    y.pos[0] = posX;
                    y.pos[1] = x.l5key === 'S' ?
                        rg.approximator_curve.dividedDifferences.calculate_polynomial( posX ) :
                        rg.experimental.expFunction( posX );
                    pointWrap.model8media_upcreate();
                }
            }
            //-------------------------------------------------
            // \\// adds methods to single base point only once
            //-------------------------------------------------
        });
        //-----------------------------------------------
        // \\// draws vertical lines and points
        //-----------------------------------------------


        if( !has( rg, 'slider-m' ) ) { //todom 'm' is wrong ...
                                       //do a real flag
            ////if slider is not already created ...
            ssF.createSliderPlaceholder_m();
            //todm make svg-scale slider: createSliderPlaceholder_a();
        }
    }
    //=========================================================
    // \\// updater helper
    //=========================================================



    ///shortcut to build medpos property
    function pn2mp( ptname ) {
        var pt = rg[ ptname ];
        pt.medpos = ssF.modpos2medpos( pt.pos );
    }

}) ();

