// //\\// Provides d&d module for set of points which act exclusively
//        one at the time and share common handler.
//        The active point is elected by "findDraggee" function
//        which is supplied at initialization time.
(function () {
    var { ns, sn, d8dp, haz, dpdec, sconf, fconf } = window.b$l.apptree({});
    d8dp.crePointFW_BSLd8d1CHAMBER = crePointFW_BSLd8d1CHAMBER;
    return;


    ///===========================================================
    /// //\\ inits common framework for the set of  point-draggees
    ///      There can be as many frameworks as one wishes.
    ///===========================================================
    function crePointFW_BSLd8d1CHAMBER({
            findDraggee, //function which finds draggeePoint
            dragSurface,

            inn2outparent, //for spinner, optional

            //the rest is optional

            //fires this function at down event and only at this event
            detected_user_interaction_effect,

            decPoint_parentClasses,
            processMouseDown,
            doCreateDynamicSpinners,
    }) {
        findDraggee = findDraggee || findDraggee_default;

        var selectedElement_flag;
        var activeDecPoint = null;
        var spinnerCandidate = null;
        var dragWraps = [];
        ///sets single lower-level handler for framework draggees
        var { eventPos_2_surfacePos } = d8dp.creFW_BSLd8d1BASE({
            surface: dragSurface,
            d8d_cb_middle2lowest,
            movesAndFindsHandle: doCreateDynamicSpinners && movesAndFindsHandle,
        });
        return {
            pointWrap_2_dragWrap_BSLd8d2PIPE: pointWrap_2_dragWrap,
            updateAllDecPoints,
        };


        function movesAndFindsHandle(rootEvent) {
            var point_on_dragSurf = eventPos_2_surfacePos(rootEvent);
            spinnerCandidate = findDraggee(point_on_dragSurf, dragWraps);

            if (activeDecPoint) {
                activeDecPoint.style.display = 'none';
            }
            const decPoint = haz(spinnerCandidate, 'decPoint');
            if (decPoint) {
                // show spinner animation and crosshair cursor when hovering
                // over draggable points
                decPoint.style.display = 'block';
                dragSurface.style.cursor = 'crosshair';
                activeDecPoint = decPoint;
            } else {
                //Only switch cursor (from default) if media mover is enabled.
                //this changes cursor back to 'pointer' after being 'crosshair'
                dragSurface.style.cursor = sconf.diagramPannerDisabled ?
                    '' : 'pointer';
            }
        }


        ///Gets position of dom-drag-handle in respect to drag-surface.
        function handle2dragsurf_pos(dragWrap) {
            var rr = dragSurface.getBoundingClientRect();
            var hh = dragWrap.dragHandleDOM.getBoundingClientRect();
            return [
                hh.left - rr.left + hh.width/2,
                hh.top - rr.top + hh.height/2
            ];
        }


        function updateAllDecPoints() {
            dragWraps.forEach(dragWrap => {
                dragWrap.decPoint && dragWrap.update_decPoint(dragWrap.decPoint);
            });
        }


        ///Creates drag handler for each specific point-draggee.
        ///Usually called when each model point is created to be dragged.
        function pointWrap_2_dragWrap({
            pointWrap,
            doProcess, //to be set at point-def.

            //:optional
            update_decPoint,
            nospinner,
            orientation,
            achieved,
            dragHandleDOM,
        }) {
            if (!ns.has(pointWrap, 'achieved')) {
                pointWrap.achieved = (achieved || achieved === 0) ?
                                     { achieved: achieved } : { achieved: {} };
            }

            update_decPoint = update_decPoint || update_decPoint_inn2outparent;
            var decPoint = null;
            if (!nospinner) {
                decPoint = dpdec.adds_decorSpinner({
                    spinner_domParent: dragSurface,
                    spinnerClsId: pointWrap.spinnerClsId,
                    dragDecorColor: pointWrap.dragDecorColor,
                    parent_classes: decPoint_parentClasses,
                    orientation,
                });
                update_decPoint(decPoint);
            }

            dragWraps.push({
                pointWrap,
                doProcessWrap,
                update_decPoint,
                decPoint,
                dragHandleDOM,
            });

            //explicit setting to avoid property in prototype:
            sn('dragPriority', pointWrap, 0);
            return;


            function doProcessWrap(arg) {
                //logical bonus: pointWrap may be missed in
                //doProcess closure ...
                arg.pointWrap = pointWrap;
                doProcess(arg);
            }

            ///does position spinner by converting
            ///inner-media-position to dom-position
            ///and setting spinner ot this dom-position
            function update_decPoint_inn2outparent(decPoint) {
                var dompos   = inn2outparent.call(pointWrap);
                decPoint.style.left = dompos[0] + 'px'; // this is just pos of decoration
                decPoint.style.top  = dompos[1] + 'px'; // not the actual draggable element
            }
        }


        ///d8d handler shared between all draggee-points.
        function d8d_cb_middle2lowest(surfMove, down_move_up, point_on_dragSurf) {
            switch (down_move_up) {
                case 'down':
                    selectedElement_flag = spinnerCandidate ||
                        findDraggee(point_on_dragSurf, dragWraps);
                    if (!selectedElement_flag) return true;

                    detected_user_interaction_effect && detected_user_interaction_effect();
                    processMouseDown && processMouseDown(selectedElement_flag.pointWrap);
                    selectedElement_flag.doProcessWrap({ down_move_up, surfMove });
                break;
                case 'move':
                case 'up':
                    spinnerCandidate = null;
                    selectedElement_flag.doProcessWrap({ down_move_up, surfMove });
                break;
            }
        }

        ///Returns: point drag Wrap which is closest to testPoint, or null
        ///         if there is none within fconf.DRAGGER_TOLERANCE
        function findDraggee_default(point_on_dragSurf, dragWraps) {
            var closestDragWrap = null;
            var closestTd = null;
            dragWraps.forEach(function (dragWrap) {
                var dompos      = handle2dragsurf_pos(dragWrap);
                var tdX         = Math.abs(point_on_dragSurf[0] - dompos[0]);
                var tdY         = Math.abs(point_on_dragSurf[1] - dompos[1]);

                //.td is a "rect-metric" for distance between
                //.point_on_dragSurf and drag-point-candidate
                var td          = Math.max(tdX, tdY);
                if (td <= fconf.DRAGGER_TOLERANCE &&
                    (!closestDragWrap || closestTd > td)) {
                    closestDragWrap = dragWrap;
                    closestTd = td;
                }
            });
            return closestDragWrap;
        }
    };
    ///============================================================
    /// \\// inits common framework for the set of  point-draggees
    ///============================================================
})();
