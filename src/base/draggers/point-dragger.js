// Makes points and slider handles of the diagram draggable.
//
// A dragged point is an object in rg. Its methods, each optional, do the work:
//   processDownEvent()      when the drag starts
//   processMoveEvent(move)  move is [x, y] from the start of the drag, with
//                           y pointing down, in the units that
//                           unitsPerCssPixel gives
//   processUpEvent()        when the drag ends
// point.achieved.achieved keeps a value from the start to the end of a drag,
// such as the point's position when it started.
(function () {
    const {
        sn, haz,
        sconf, toreg,
        stdMod, sDomF,
    } = window.b$l.apptree({
        sDomFExportList: {
            addPointDragger,
            addDragger,
            attachDragger,
        },
    });
    return;


    // Makes the registered point rg[pname] draggable, and returns it.
    // acceptPos(newPos, move) decides where the point goes: it returns true
    // to move the point to newPos, which it may change first, or false to
    // leave the point where it is. It can also be set later, as
    // point.acceptPos. By default, the point goes wherever it's dragged.
    //
    // If a page needs to do more when a drag starts or ends, it gives the
    // point the method processOwnDownEvent or processOwnUpEvent.
    function addPointDragger({ pname, acceptPos = () => true, orientation }) {
        const point = toreg(pname)({
            pname,
            pos: sconf.pname2point[pname],
            pcolor: sDomF.getFixedColor(pname),
            acceptPos,
            processDownEvent,
            processMoveEvent,
            processUpEvent,
        })();
        addDragger({
            point,
            arrows: { orientation: orientation || findOrientation(point) },
        });
        return point;
    }

    // tells which arrows to show when the mouse is over the point
    function findOrientation(point) {
        const x = haz(point, 'draggableX');
        const y = haz(point, 'draggableY');
        if (x && y) return 'rotate';
        return y ? 'axis-y' : 'axis-x';
    }

    // Lists a point for start-dragging.js, which makes it draggable
    // when the page is ready.
    // arrows: { color, orientation }, both optional; without arrows, the point
    // shows none. See drag-area.js.
    function addDragger(dragger) {
        sn('draggers', stdMod, []).push(dragger);
    }


    //==============================================
    // //\\ dragging a point of the model
    //      in these methods, "this" is the point
    //==============================================
    function processDownEvent() {
        this.achieved.achieved = [...this.pos];
        this.processOwnDownEvent?.();
    }

    function processMoveEvent(move) {
        sDomF.hideBookPicture();
        const [startX, startY] = this.achieved.achieved;
        const newPos = [startX + move[0], startY - move[1]];
        if (this.acceptPos(newPos, move)) {
            this.pos[0] = newPos[0];
            this.pos[1] = newPos[1];
            stdMod.model8media_upcreate();
        }
    }

    function processUpEvent() {
        this.processOwnUpEvent?.();
        stdMod.model8media_upcreate();
    }
    //==============================================
    // \\// dragging a point of the model
    //==============================================


    function attachDragger({ point, arrows }) {
        stdMod.dragArea.addDragger({
            point,
            arrows: arrows && { color: point.pcolor, ...arrows },
            onDrag: ({ stage, move }) => {
                switch (stage) {
                    case 'down':
                        point.processDownEvent?.();
                        break;
                    case 'move': {
                        const scale = unitsPerCssPixel(point);
                        point.processMoveEvent?.([move[0] * scale, move[1] * scale]);
                        break;
                    }
                    case 'up':
                        point.processUpEvent?.();
                        break;
                }
            },
        });
    }

    // see coordinates.js for the units
    function unitsPerCssPixel(point) {
        const mediaUnits = sDomF.mediaUnitsPerCssPixel();
        if (haz(point, 'diagramPanner')) return mediaUnits;
        // points which stay in place when the reader zooms the diagram
        if (haz(point, 'unscalable')) return mediaUnits / sconf.originalMod2inn_scale;
        return mediaUnits * sconf.inn2mod_scale;
    }
})();
