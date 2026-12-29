(function () {
    var {
        ns, sn, $$, haz, has,
        sconf, toreg,
        stdMod, sDomF,
    } = window.b$l.apptree({
        ssFExportList: {
            rgXSlider__2__dragwrap_gen_list,
        },
        sDomFExportList: {
            rgX_2_dragWrap,
            params__2__rgX8dragwrap_gen_list,
            pname__2__rgX8dragwrap_gen_list,
        },
    });
    return;


    ///===================================================
    /// point X dragger interface
    ///     this.achieved.achieved will be created by
    ///     d8d framework
    /// does this make medpos? - no.
    ///
    /// api
    ///     acceptPos( newPos ) is supplied via args;
    ///     api permits usage of own-defined methods:
    ///         rgX.processOwnDownEvent
    ///         rgX.processOwnUpEvent
    ///         (rgX = this)
    ///
    ///===================================================
    ///possibly outdated, the only lemma 11 relies on this:
    function pname__2__rgX8dragwrap_gen_list(pname,) {
        return params__2__rgX8dragwrap_gen_list({ pname, });
    }
    function params__2__rgX8dragwrap_gen_list({
        pname, acceptPos, orientation, pos, nospinner,
    }) {
        pos                     = pos || ns.haz(sconf.pname2point, pname) || [];
        var rgX                 = toreg(pname)('pname', pname)('pos', pos)();
        sn('pname2point', sconf)[pname] = pos;
        rgX.acceptPos           = acceptPos || (_=>true);
        rgX.move_2_updates      = move_2_updates;
        rgX.processDownEvent    = processDownEvent;
        rgX.processUpEvent      = processUpEvent;
        rgX.pcolor              = sDomF.getFixedColor(rgX.pname);
        orientation = orientation ||
        (haz(rgX, 'draggableY') && haz(rgX, 'draggableX') ?
            'rotate' :
            (haz(rgX, 'draggableY') ? 'axis-y' :
                haz(rgX, 'draggableX') ? 'axis-x' : ''
            )
        );

        stdMod.customDraggers_list.push(
            (function (medD8D) {
                ///does this make medpos? - no.
                sDomF.rgX_2_dragWrap({
                    medD8D,
                    rgX,
                    orientation,
                    nospinner,
                });
            })
        );
        return rgX;
    }

    function move_2_updates(
        //see: pWrap.move_2_updates(
        //"fullMoveInsideMathModel",
        //is in model units except for diagram-panner(-as-a-whole)
        dragMove,  //possibly upside down along vertical axis

        //possibly in media units, not im model units,
        mouseOnSurf
    ) {
        sDomF.hideBookPicture();
        if (ns.has(this, 'diagramPanner')) {
            //// non-ordinary case:
            //// dragging model as a whole "inside media"
            //sconf.originX_onPicture - original position remains intact
            //sconf.modorInPicX - moves as user does "move model origin"
            sconf.modorInPicX = this.achieved.achieved[0] + dragMove[0];
            sconf.modorInPicY = this.achieved.achieved[1] + dragMove[1];

            this.medpos[0] = mouseOnSurf[0];
            this.medpos[1] = mouseOnSurf[1];
            this.svgel.setAttributeNS(null, 'cx', this.medpos[0]);
            this.svgel.setAttributeNS(null, 'cy', this.medpos[1]);
            stdMod.model8media_upcreate();
            return;
        }

        //// ordinary case
        //// dragging ordinary model point
        var newPos = [
            this.achieved.achieved[0] + dragMove[0], //"fullMoveInsideMathModel"
            this.achieved.achieved[1] - dragMove[1],
        ];
        var accepted = this.acceptPos(newPos, dragMove);
        if (accepted) {
            ns.paste(this.pos, newPos);
            stdMod.model8media_upcreate();
        }
    }

    ///must be in contex of pointWrap ( like this = rg.B )
    function processDownEvent(arg) {
        if (ns.haz(this, 'diagramPanner')) {
            //// non-ordinary case:
            this.hideD8Dpoint = false;
            $$.wrap(this.svgel).toggleClass('undisplay', false);

            this.medpos = sDomF.cssToMedia(arg.point_on_dragSurf);
            this.svgel.setAttributeNS(null, 'cx', this.medpos[0]);
            this.svgel.setAttributeNS(null, 'cy', this.medpos[1]);
            if (ns.haz(arg.dragWrap, 'decPoint')) {
                $$.wrap(arg.dragWrap.decPoint)
                    .css('display', 'block')
                    ;
            }
            stdMod.simScene.style.cursor = 'grabbing';
        } else {
            //// ordinary case
            //// DOES A SURPRISE: changes the type of
            //// this.achieved.achieved
            //// from object to array:
            this.achieved.achieved = ns.paste([], this.pos);
        }

        this.processOwnDownEvent?.();
    }

    function processUpEvent(arg) {
        if (ns.haz(this, 'diagramPanner')) {
            this.achieved.achieved[0] = sconf.modorInPicX;
            this.achieved.achieved[1] = sconf.modorInPicY;

            //// non-ordinary case:
            this.undisplay = true;
            this.hideD8Dpoint = true;
            $$.wrap(this.svgel).toggleClass('undisplay', true);
            $$.wrap(this.svgel).removeClass('grabbing');
            if (ns.haz(arg.dragWrap, 'decPoint')) {
                $$.wrap(arg.dragWrap.decPoint).css('display', 'none');
            }
            //vital to toggle pointer from grabbing:
            stdMod.simScene.style.cursor = 'pointer';
        }

        this.processOwnUpEvent?.();
        stdMod.model8media_upcreate(); //capital update, todo: check
    }


    function rgX_2_dragWrap({
            medD8D,
            rgX,            //===pointWrap
                            //must have rgX.pname: for spinner
                            //see ** below
            orientation,
            nospinner,
    }) {
        var pointWrap               = rgX;
        pointWrap.spinnerClsId      = 'point-' +
            sDomF.toCssIdentifier(rgX.pname) +
            '-slider';
        //**rgX must have dragDecorColor' ) || pcolor:
        pointWrap.dragDecorColor    = haz(rgX, 'dragDecorColor') || rgX.pcolor;
        var argc = { //= see: **api-pointWrap_2_dragWrap
            pointWrap: rgX,

            doProcess,
            orientation: orientation,
            nospinner: nospinner,
        };
        medD8D.pointWrap_2_dragWrap_BSLd8d2PIPE(argc);

        // Move handler to the top of the svg so it never
        // disappears when it is overlapped by other elements
        const svg = document.querySelector('svg.bsl--svgscene');
        const handlers = document.querySelectorAll('circle[fill="white"]');
        handlers.forEach((element) => {
          svg.appendChild(element);
        });
    }

    function doProcess(
        /*
            //see: **api-doProcessWrap
            down_move_up    : down_move_up, //flag, string
            surfMove        : surfMove,     //possibly = move from start to current,
            moveIncrement   : moveIncrement,
            dragWrap        : selectedElement_flag,
            point_on_dragSurf,

       */
        arg
    ) {
        var pWrap = arg.pointWrap;
        switch (arg.down_move_up) {
            case 'down':
                //**rgX optionally can have processDownEvent method:
                pWrap.processDownEvent?.(arg);
                break;
            case 'up':
                //**rgX optionally can have processUpEvent method:
                pWrap.processUpEvent?.(arg);
                break;
            case 'move':

                //**rgX can be media mover engine
                if (ns.haz(pWrap, 'diagramPanner')) {
                    var css2model = sDomF.mediaUnitsPerCssPixel();
                    var mouseOnSurf = sDomF.cssToMedia(arg.point_on_dragSurf);
                } else if (haz(pWrap, 'unscalable')) {
                    ////good for bottom side sliders which must igonre zooming
                    var css2model = sDomF.mediaUnitsPerCssPixel() / sconf.originalMod2inn_scale;
                } else {
                    //move in model units
                    var css2model = sDomF.mediaUnitsPerCssPixel() * sconf.inn2mod_scale;
                }
                var scaledMove = [
                    arg.surfMove[0] * css2model,
                    arg.surfMove[1] * css2model,
                ];
                //**rgX must have move_2_updates,
                //  for some rgX, move_2_updates is added when composing
                //  from draggable point set in ?sconf,
                //  this sub. basically creates newPos from move
                pWrap.move_2_updates(

                    //"fullMoveInsideMathModel",
                    //is in model units except for diagram-panner(-as-a-whole)
                    scaledMove,

                    mouseOnSurf, //possibly in media units, not im model units,
                );
                break;
        }
    }


    //==========================================
    // //\\ attemt to unify dragger for point
    //==========================================
    function rgXSlider__2__dragwrap_gen_list({
        rgX,
        orientation,
        nospinner,
    }) {
        stdMod.customDraggers_list.push(
            (function (medD8D) {
                rgX.dragDecorColor = rgX.pcolor; //'#00aaba';
                sDomF.rgX_2_dragWrap({
                    medD8D,
                    rgX,
                    orientation,
                    nospinner,
                })
            })
        );
        //todm ... do automate
        stdMod.railsCustomSlidersCount = has(stdMod, 'railsCustomSlidersCount') ?
            stdMod.railsCustomSlidersCount + 1 : 1;
    }
})();
