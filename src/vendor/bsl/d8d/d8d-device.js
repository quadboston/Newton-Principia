//***************************************************************************************************
// //\\//   "maximally closes to device" level drag and drop processor;
//          ns.d8dp.creFW_BSLd8d1BASE
//              - a method of the layer between mouse/touch events and application
//                  - handles DOM events,
//                  - submits results to app-processor, d8d_cb_middle2lowest
//                    which can cancel d8d if returns "forbidden=true" ( see below ).
//          Copyright (c) 2018-2021 Konstantin Kirillov. License MIT.
//***************************************************************************************************
(function () {
    var { d8dp, sconf } = window.b$l.apptree({});
    var mouseMoveCount = 0;


    ///****************************************************************
    /// d8d object constructor
    //  this is most basic d8d constructor sitting on the "bottom" of
    //  all d8d constructs of the application,
    ///****************************************************************
    d8dp.creFW_BSLd8d1BASE = function ({
        //:application-level-handler
        // see function-call-signature in code below
        d8d_cb_middle2lowest,

        //element which gets the events and in which
        //positions are measured
        surface,

        movesAndFindsHandle, //optional
    }) {
        //.is a d8d-in-progress-flag ...
        var startPoint	= null;

        surface.addEventListener('touchstart', doStartDown);
        surface.addEventListener('mousedown', doStartDown);
        if (movesAndFindsHandle &&  !mouseMoveCount) {
            surface.addEventListener('mousemove', movesAndFindsHandle);
            mouseMoveCount++;
        }
        return { eventPos_2_surfacePos };


        //*****************************************
        // //\\ DOWN SUBROUTINES
        //*****************************************
        function doStartDown(ev) {
            var forbidden;
            if (skipD8D(ev)) return;

            ///touch-down
            if (ev.touches && ev.touches.length === 1) {
                forbidden = do_complete_down(ev.touches[0]);
                if (!forbidden) {
                    stopsAftershocks(ev);
                    surface.addEventListener('touchmove',   touchMove);
                    surface.addEventListener('touchend',    touchEnd);
                    surface.addEventListener('touchcancel', touchEnd);
                }
            ///mouse-down
            } else {
                forbidden = do_complete_down(ev);
                if (!forbidden) {
                    stopsAftershocks(ev);
                    surface.addEventListener('mousemove', mouseMove);
                    surface.addEventListener('mouseup',   mouseEnd);
                    surface.addEventListener('mouseleave',  mouseEnd);
                }
            }
            //If media mover is disabled only remove the event listener if not
            //forbidden (a dragger was found).  Otherwise if media mover is
            //disabled and doCreateDynamicSpinners is enabled, there's an issue
            //where the arrows for all draggers no longer appear, when moving
            //the mouse around after clicking empty space (where there aren't
            //any draggers).  Then they only reappear on mouse up after
            //clicking a dragger.
            if (movesAndFindsHandle && mouseMoveCount && (
                !sconf.diagramPannerDisabled || !forbidden)) {
                surface.removeEventListener('mousemove', movesAndFindsHandle);
                mouseMoveCount--;
            }
        }

        function do_complete_down(childEvent) {
            if (startPoint !== null) {
                return true;
            }
            var point_on_dragSurf = eventPos_2_surfacePos(childEvent);
            var forbidden = d8d_cb_middle2lowest([0, 0], 'down', point_on_dragSurf);
            if (forbidden) {
                return true;
            }
            startPoint = point_on_dragSurf;
        }
        //*****************************************
        // \\// DOWN SUBROUTINES
        //*****************************************


        //*****************************************
        // //\\ MOVE SUBROUTINES
        //*****************************************
        function touchMove(ev) {
            mouseMove(ev.touches[0], ev);
        }

        function mouseMove(childEvent, rootEvent) {
            stopsAftershocks(rootEvent || childEvent);
            var surfPoint = eventPos_2_surfacePos(childEvent);
            //total move which begins from down event
            var surfMove = [
                surfPoint[0] - startPoint[0],
                surfPoint[1] - startPoint[1]
            ];
            d8d_cb_middle2lowest(surfMove, 'move', surfPoint);
        }
        //*****************************************
        // \\// MOVE SUBROUTINES
        //*****************************************


        //*****************************************
        // //\\ END SUBROUTINES
        //*****************************************
        function touchEnd(ev) {
            surface.removeEventListener('touchmove',   touchMove);
            surface.removeEventListener('touchend',    touchEnd);
            surface.removeEventListener('touchcancel', touchEnd);
            do_complete_end(ev);
        }

        function mouseEnd(ev) {
            surface.removeEventListener('mousemove', mouseMove);
            surface.removeEventListener('mouseup',  mouseEnd);
            surface.removeEventListener('mouseleave', mouseEnd);
            do_complete_end(ev);
            if (movesAndFindsHandle && !mouseMoveCount) {
                mouseMoveCount++;
                surface.addEventListener('mousemove', movesAndFindsHandle);
            }
        }

        function do_complete_end(ev) {
            stopsAftershocks(ev);
            d8d_cb_middle2lowest(null, 'up', null);
            startPoint = null;
        };
        //*****************************************
        // \\// END SUBROUTINES
        //*****************************************


        //*****************************************
        // //\\ HELPERS
        //*****************************************
        ///converts event pos to domelem-css-pos
        function eventPos_2_surfacePos(event) {
            var box	= surface.getBoundingClientRect();
            return [
                Math.round(event.clientX - box.left),
                Math.round(event.clientY - box.top)
            ];
        }

        ///protects textarea, form elements ... from dragging
        ///to preserve ordinary clicks on form elements or other controls
        function skipD8D(ev) {
            var tag = ev.target.tagName.toLowerCase();
            return tag === 'textarea' || tag === 'input' ||
                   tag === 'select' || tag === 'button';
        }

        ///Can be used to prevent the events set in this module to
        ///to be caught by native or other event-handlers.
        function stopsAftershocks(rootEvent) {
            rootEvent.preventDefault();
            rootEvent.stopImmediatePropagation();
        }
        //*****************************************
        // \\// HELPERS
        //*****************************************
    };
})();
