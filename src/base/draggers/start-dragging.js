// Turns on dragging and zooming in the diagram, once per page load.
// Lemmas 2, 3 and 4 have their own code for this.
(function () {
    const {
        haz, d8dp,
        fconf,
        ssF, sDomF,
        stdMod,
    } = window.b$l.apptree({
        sDomFExportList: { startDragging },
    });
    return;


    function startDragging() {
        ssF.createToolsSliders();
        sDomF.setupZoom(stdMod.svgScene$);

        stdMod.medD8D = d8dp.crePointFW_BSLd8d1CHAMBER({
            findDraggee: findDragger,
            dragSurface: stdMod.simScene,
            decPoint_parentClasses: fconf.dragPointDecoratorClasses,
            inn2outparent: sDomF.mediaToCss,
            doCreateDynamicSpinners: true,
        });
        // the diagram itself can be dragged
        stdMod.simScene.style.cursor = 'grab';

        stdMod.draggers.forEach(dragger => {
            sDomF.attachDragger(stdMod.medD8D, dragger);
        });
        bringHandlesToFront();
    }

    // draws the white circles of draggable points above everything else
    function bringHandlesToFront() {
        const svg = document.querySelector('svg.bsl--svgscene');
        document.querySelectorAll('circle[fill="white"]').forEach(handle => {
            svg.appendChild(handle);
        });
    }


    // Finds what a drag that starts at cssPos moves. Among the points within
    // DRAGGER_TOLERANCE, the one with the highest dragPriority wins, then the
    // closest one. Away from all points, it's the whole diagram.
    // draggers: the d8d framework's objects; "pointWrap" is the point
    function findDragger(cssPos, draggers) {
        const [x, y] = sDomF.cssToMedia(cssPos);
        let panner = null;
        let found = null;
        let foundDistance, foundPriority;

        draggers.forEach(dragger => {
            const point = dragger.pointWrap;
            if (haz(point, 'diagramPanner')) {
                panner = dragger;
                return;
            }
            if (haz(point, 'hideD8Dpoint')) return;

            // the area around a point that catches the mouse is a square
            const distance = Math.max(
                Math.abs(x - point.medpos[0]),
                Math.abs(y - point.medpos[1])
            );
            if (distance > fconf.DRAGGER_TOLERANCE) return;

            const priority = point.dragPriority;
            if (!found || priority > foundPriority ||
                (priority === foundPriority && distance < foundDistance)
            ) {
                found = dragger;
                foundDistance = distance;
                foundPriority = priority || 0;
            }
        });
        return found || panner;
    }
})();
