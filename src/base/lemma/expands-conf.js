//expands sconf.js into rg, topicColors_repo and
//"unifies" and normalizes them,
(function () {
    const {
        sn, haz, has, eachprop,
        rg, fconf, sf, ssF, sDomF, topicColors_repo,
        topicColors_repo_camel2col,
        toreg,
    } = window.b$l.apptree({ ssFExportList: { doExpandConfig } });
    const LETTER_ROTATION_RADIUS_PER_1000 = 30;
    const LETTER_CENTER_X_PER_FONT_SIZE = 0.2;
    const LETTER_CENTER_Y_PER_FONT_SIZE = 0.3;
    return;


function doExpandConfig() {
    var {
        topicColors_elected,
        originalPoints,

        //required, part of sf api,
        //done in picture-system y-coord:
        //(pic.bottom-y=+picHeight)
        modorInPicX,
        modorInPicY,

        //the same as above, but depricated:
        originX_onPicture,
        originY_onPicture,

        pictureWidth,
        pictureHeight,

        mod2inn_scale,
    } = sf;
    //secures omitted settings
    originX_onPicture = typeof modorInPicX === 'undefined' ?
                        originX_onPicture : modorInPicX;
    originY_onPicture = typeof modorInPicY === 'undefined' ?
                        originY_onPicture : modorInPicY;

    modorInPicX = originX_onPicture;
    modorInPicY = originY_onPicture;

    //todo: this thing also gets more members from "dragger engine": poor job,
    var pname2point = sn('pname2point', sf);

    //----------------------------------
    // //\\ MONITOR Y FLIP
    //----------------------------------
    //  application coordinate Y
    //  -1 if it goes in opposite-to-screen
    //      direction starting from
    //      centerY_onPicture
    //  1  codirectional with the screen
    //     which means from screen-top to
    //      screen bottom
    var MONITOR_Y_FLIP = -1 * fconf.mod2inn_scaleY;
    //----------------------------------
    // \\// MONITOR Y FLIP
    //----------------------------------

    //---------------------------------------------------------------------------
    // //\\ derives initial model parameters from picture's points
    //---------------------------------------------------------------------------
    var inn2mod_scale = 1/mod2inn_scale;

    ///adds point's color from topicColors_elected if missed
    eachprop(originalPoints, (point, pname) => {
        point.pcolor = haz(point, 'pcolor') || topicColors_elected[pname];
    });

    ///it is vital to set these pars now ...
    ///they are used in function calls a little below this block ...
    Object.assign(sf, {
        //----------------------------------
        // //\\ model-view parameters
        //----------------------------------
        MONITOR_Y_FLIP,

        inn2mod_scale,

        //do use:
        modorInPicX,
        modorInPicY,
        //.......................................
        //do rid:
        //todm: too long to fix everywhere ...
        originX_onPicture: modorInPicX,
        originY_onPicture: modorInPicY,
        //.......................................

        // **api innerMediaHeight
        innerMediaHeight: pictureHeight + sf.SLIDERS_LEGEND_HEIGHT,
        innerMediaWidth: pictureWidth,
        //----------------------------------
        // \\// model-view parameters
        //----------------------------------
    });

    var estimatedPictureSize = Math.max(
        pictureWidth,
        pictureHeight,
    );
    var estimatesSizeScale = estimatedPictureSize/1000;

    var factor = MONITOR_Y_FLIP * inn2mod_scale;
    (function () {
        ///--------------------------------------------------
        ///equalizes repo and elected and makes place in rg
        ///--------------------------------------------------
        Object.keys(topicColors_elected).forEach(camelId => {
        toreg(camelId)('pname', camelId);
            var lowId = sDomF.toCssIdentifier(camelId);
            let tr = topicColors_repo[lowId] = topicColors_elected[camelId];
            topicColors_repo_camel2col[camelId] = tr;
        });

        //--------------------------------------------------
        // //\\ expands originalPoints placeholders
        //--------------------------------------------------
        eachprop(originalPoints, (op, pname) => {
            if (Array.isArray(op)) {
                ////handles array of originalPoints

                //prepares 3 properties for batch assignment
                var doPaintPname = has(op, 'doPaintPname') ?
                                    op.doPaintPname : true;
                var draggableX   = haz(op, 'draggableX');
                var draggableY   = haz(op, 'draggableY');

                op.forEach((opInArr, inIx) => {
                    opInArr.draggableX = has(opInArr, 'draggableX') ?
                                            opInArr.draggableX : draggableX;
                    opInArr.draggableY = has(opInArr, 'draggableY') ?
                                            opInArr.draggableY : draggableY;
                    opInArr.doPaintPname = has(opInArr, 'doPaintPname') ?
                                            opInArr.doPaintPname : doPaintPname;
                    expandsOrPoint(opInArr, pname + '-' + inIx);
                });
            } else {
                ////handles single originalPoint
                expandsOrPoint(op, pname);
            }
        });
        //--------------------------------------------------
        // \\// expands originalPoints placeholders
        //--------------------------------------------------

        //----------------------------------
        // //\\ expands lines placeholders
        //----------------------------------
        const lines = {};
        sf.linesArray.forEach((lineConf) => {
            var lname = Object.keys(lineConf)[0];
            lines[lname] = lineConf[lname];
        });

        ///apparently non-unified with shapes-points, points have more properties
        eachprop(lines, (gshape, pname) => {
            let rgX = sn(pname, rg);
            rgX.pname = pname;
            [
                'caption',
                'captionShiftNorm',
                'undisplay',
                'vectorTipIx',
                'tipFraction',
                'tipFill',
                'pivotNames',
                'stroke-width',
            ].forEach(propname => {
                has(gshape, propname) && (rgX[propname] = gshape[propname]);
            });

            //drawsConfiguredLine() passes these settings to drawsLine(), too;
            //pcolor is converted to a css color here
            if (has(gshape, 'pcolor')) {
                var tk = sDomF.toCssIdentifier(pname);
                //concat() separates generic color-arrays from
                let fc = topicColors_repo[tk] = gshape.pcolor.concat();
                topicColors_repo_camel2col[pname] = fc;
                rgX.pcolor = sDomF.getFixedColor(gshape.pcolor);
            } else {
                rgX.pcolor = sDomF.getFixedColor(pname);
            }

            let gclass = haz(gshape, 'cssClass');
            if (gclass) {
                if (gclass.indexOf('--') > 0) {
                    gclass += ' hidee';
                    gshape.cssClass = gclass;
                }
            }
            rgX.cssClass = gclass;
            rgX.fontSize    = estimatesSizeScale * fconf.LETTER_FONT_SIZE_PER_1000;
            //---------------------------------------------------------
            // \\// transfers properties from line-options to rg-lines:
            //---------------------------------------------------------
        });
        //----------------------------------
        // \\// expands lines placeholders
        //----------------------------------
        return;

        ///rg becomes normalized expansion of originalPoints
        function expandsOrPoint(op, pname) {
            //todo ... non-readable: it tranfers properties from
            //??original points to here,
            //      this must be clearly written in code,
            var pictureP    = haz(op, 'pos');  //=media pos

            //at the moment for missing flag, doPaintPname === true,

            var doPaintPname = has(op, 'doPaintPname') ?
                                op.doPaintPname : true;
            var draggableX = has(op, 'draggableX') ? op.draggableX : false;
            var draggableY = has(op, 'draggableY') ? op.draggableY : false;

            var pos = pname2point[pname] = !pictureP ?
                [0, 0] :
                [(pictureP[0] - originX_onPicture) * inn2mod_scale,
                    (pictureP[1] - originY_onPicture) * factor,
                ];
            //creates rgX or reuses existing one
            var rgX = op.rgX = ssF.registersPoint({ pname, pos });

            //in some weird lemmas, rgX.draggableX is defined
            //in sf.js, don't erase it:
            sn('draggableX', rgX, draggableX);
            sn('draggableY', rgX, draggableY);

            if (has(op, 'cssClass')) {
                let opclass = op.cssClass;
                if (opclass.indexOf('--') > 0) {
                    opclass += ' hidee';
                    op.cssClass = opclass;
                }
                rgX.classmark = opclass;
            }
            rgX.doPaintPname = doPaintPname;

            if (has(op, 'pcolor')) {
                var tk = sDomF.toCssIdentifier(pname);
                let fc = topicColors_repo[tk] = op.pcolor; //low
                topicColors_repo_camel2col[pname] = fc;       //camel
                rgX.pcolor = sDomF.getFixedColor(op.pcolor);
            } else {
                rgX.pcolor = sDomF.getFixedColor(pname);
            }
            rgX.undisplay = false;

            //todm ... make it a stand-alone function to facilitate
            //         dynamic points creation ... to avoid extra declaration
            //----------------------------------------------------------
            // //\\ sets up point letters
            //----------------------------------------------------------
            var letterOffset    = estimatesSizeScale * (
                has(op, 'letterRotRadius') ?
                op.letterRotRadius :
                LETTER_ROTATION_RADIUS_PER_1000);
            var fontSize        = estimatesSizeScale * (
                has(op, 'fontSize') ?
                   op.fontSize :
                   fconf.LETTER_FONT_SIZE_PER_1000);
            var letterShift     = haz(op, 'letterShift');
            if (letterShift) {
                rgX.letterOffsetX = letterShift[0];
                rgX.letterOffsetY = letterShift[1];
            } else {
                var letterAngle     = has(op, 'letterAngle') ?
                                        op.letterAngle : 0;
                var rad             = letterAngle / 180 * Math.PI;
                rgX.letterOffsetX   = letterOffset * Math.cos(rad) -
                                        fontSize*LETTER_CENTER_X_PER_FONT_SIZE;
                rgX.letterOffsetY   = letterOffset * Math.sin(rad) -
                                        fontSize*LETTER_CENTER_Y_PER_FONT_SIZE;
            }
            rgX.letterOffsetY   *= -1; //for screen y-direction

            rgX.fontSize = fontSize;
            //----------------------------------------------------------
            // \\// sets up point letters
            //----------------------------------------------------------
            [
                'hideD8Dpoint',
                'undisplayAlways',
                'displayAlways',
                'showsWhileLettersHidden',
                //radius of the point's circle
                'initialR',
                'unscalable',
            ].forEach(propname => {
                has(op, propname) && (rgX[propname] = op[propname]);
            });
            [
                'caption',
                'conditionalDrag',
                'style',
            ].forEach(propname => {
                rgX[propname] = haz(op, propname);
            });
        }
    })();
    //---------------------------------------------------------------------------
    // \\// derives initial model parameters from picture's points
    //---------------------------------------------------------------------------

    sn('hover_width', sf,
        Math.max(1,  sf.default_tp_stroke_width));
    sn('nonhover_width', sf,
        Math.max(1,  sf.hover_width/2));
}
})();
