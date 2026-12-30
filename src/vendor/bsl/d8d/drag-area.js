// d8d, "drag and drop": makes things inside an element draggable, with the
// mouse or a finger.
// (c) 2018-2021 Konstantin Kirillov. License MIT.
//
//      const dragArea = d8dp.createDragArea({ element, findDragger, arrowsPosition });
//      dragArea.addDragger({ point, onDrag, arrows });
//
// Positions are [x, y] in css pixels, from the top left corner of the element.
(function () {
    const { $$, has, d8dp } = window.b$l.nstree();
    // a mouse press on these does its usual work
    const FORM_CONTROLS = ['TEXTAREA', 'INPUT', 'SELECT', 'BUTTON'];
    d8dp.createDragArea = createDragArea;
    return;


    // findDragger(pos, draggers) returns the dragger that a drag from pos moves,
    // or null. The draggers are the objects given to addDragger.
    // arrowsPosition(point) returns the position of a point's arrows. It can be
    // left out if no dragger has arrows.
    function createDragArea({ element, findDragger, arrowsPosition }) {
        const draggers = [];
        // the dragger under the mouse, and the one being dragged
        let hovered = null;
        let dragged = null;
        let startPos;
        let shownArrows$ = null;

        element.addEventListener('mousedown', startDrag);
        element.addEventListener('touchstart', startDrag);
        if (arrowsPosition) {
            element.addEventListener('mousemove', showWhatCanBeDragged);
        }
        return { addDragger, placeArrows };


        // point: the object that is dragged. A point without these properties
        //      gets them:
        //          dragPriority       0; findDragger can use it to choose
        //                             between points
        //          achieved.achieved  a value to keep from the start to the end
        //                             of a drag; it starts as "achieved"
        // onDrag({ stage, move, point }): does the work. The stage is
        //          'down'  the drag starts
        //          'move'  the mouse moved; move is [x, y] from the start
        //          'up'    the drag ends
        // arrows: { color, orientation }, for spinning arrows around the point
        //      while the mouse is over it. The orientation is 'axis-x', which
        //      is the default, 'axis-y' or 'rotate'.
        function addDragger({ point = {}, onDrag, achieved = {}, arrows }) {
            if (!has(point, 'achieved')) {
                point.achieved = { achieved };
            }
            if (!has(point, 'dragPriority')) {
                point.dragPriority = 0;
            }
            draggers.push({
                point,
                onDrag,
                arrows$: arrows ? createArrows(arrows) : null,
            });
        }


        //==============================================
        // //\\ arrows
        //==============================================
        // see src/base/css/drag-arrows.css
        function createArrows({ color, orientation = 'axis-x' }) {
            return $$.create('div')
                .addClass('drag-arrows ' + orientation)
                .css('color', color)
                .css('display', 'none')
                .to(element);
        }

        // moves the arrows to their points; for when the points have moved
        function placeArrows() {
            draggers.forEach(({ point, arrows$ }) => {
                if (!arrows$) return;
                const [x, y] = arrowsPosition(point);
                arrows$.css('left', x + 'px').css('top', y + 'px');
            });
        }

        function showWhatCanBeDragged(event) {
            if (dragged) return;
            hovered = findDragger(positionOf(event), draggers);
            shownArrows$?.css('display', 'none');
            shownArrows$ = hovered?.arrows$;
            shownArrows$?.css('display', 'block');
            element.style.cursor = shownArrows$ ? 'crosshair' : hovered ? 'pointer' : '';
        }
        //==============================================
        // \\// arrows
        //==============================================


        //==============================================
        // //\\ dragging
        //==============================================
        function startDrag(event) {
            if (dragged || FORM_CONTROLS.includes(event.target.tagName)) return;
            // two fingers zoom the diagram, see zoom.js
            if (event.touches?.length > 1) return;

            startPos = positionOf(event);
            dragged = hovered || findDragger(startPos, draggers);
            if (!dragged) return;
            dragged.onDrag({ stage: 'down', point: dragged.point });
            keepEvent(event);

            const { move, end } = dragEvents(event);
            element.addEventListener(move, continueDrag);
            end.forEach(type => element.addEventListener(type, endDrag));
        }

        function continueDrag(event) {
            keepEvent(event);
            const [x, y] = positionOf(event);
            dragged.onDrag({
                stage: 'move',
                move: [x - startPos[0], y - startPos[1]],
                point: dragged.point,
            });
        }

        function endDrag(event) {
            const { move, end } = dragEvents(event);
            element.removeEventListener(move, continueDrag);
            end.forEach(type => element.removeEventListener(type, endDrag));

            keepEvent(event);
            dragged.onDrag({ stage: 'up', point: dragged.point });
            dragged = null;
            hovered = null;
        }

        // the types of the events that continue and end a drag
        function dragEvents(event) {
            return event.type.startsWith('touch') ?
                { move: 'touchmove', end: ['touchend', 'touchcancel'] } :
                { move: 'mousemove', end: ['mouseup', 'mouseleave'] };
        }

        function positionOf(event) {
            const { clientX, clientY } = event.touches ? event.touches[0] : event;
            const { left, top } = element.getBoundingClientRect();
            return [Math.round(clientX - left), Math.round(clientY - top)];
        }

        // keeps the event from selecting text or scrolling the page, and from
        // starting a drag in an element around this one
        function keepEvent(event) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
        //==============================================
        // \\// dragging
        //==============================================
    }
})();
