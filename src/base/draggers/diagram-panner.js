// Lets the reader pan the diagram: a drag that starts away from every
// draggable point moves the whole diagram.
(function () {
    const {
        sconf, stdMod, sDomF, rg, toreg,
    } = window.b$l.apptree({
        sDomFExportList: {
            addDiagramPanner,
            resetModelPos,
        },
    });
    return;


    // The panner is dragged like a point (see point-dragger.js), but it has
    // no place in the diagram: findDragger in start-dragging.js picks it when
    // no point is near the mouse.
    // panner.achieved.achieved is where the model's origin was, in media
    // units, when the drag started; zooming the diagram updates it, too.
    function addDiagramPanner() {
        const panner = toreg('diagram-panner')({
            pname: 'diagram-panner',
            diagramPanner: true,
            achieved: { achieved: [sconf.modorInPicX, sconf.modorInPicY] },
            processDownEvent: () => {
                stdMod.simScene.style.cursor = 'grabbing';
            },
            processMoveEvent: move => {
                sDomF.hideBookPicture();
                sconf.modorInPicX = panner.achieved.achieved[0] + move[0];
                sconf.modorInPicY = panner.achieved.achieved[1] + move[1];
                stdMod.model8media_upcreate();
            },
            processUpEvent: () => {
                panner.achieved.achieved = [sconf.modorInPicX, sconf.modorInPicY];
                stdMod.simScene.style.cursor = 'pointer';
                stdMod.model8media_upcreate();
            },
        })();
        sDomF.addDragger({ point: panner, nospinner: true });
    }

    // moves the diagram back to where it was when the page loaded
    function resetModelPos() {
        sconf.modorInPicX = sconf.originX_onPicture;
        sconf.modorInPicY = sconf.originY_onPicture;
        rg['diagram-panner'].achieved.achieved = [sconf.modorInPicX, sconf.modorInPicY];
    }
})();
