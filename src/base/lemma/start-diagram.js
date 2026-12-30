// Starts the diagram when the page loads.
(function () {
    const {
        ns, haz, eachprop,
        sconf, fconf, ssF, sDomF, sDomN,
        stdMod, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            startDiagram,
        },
    });
    return;


    // Called by app-main.js when the page's files and essays are loaded.
    // The first drawing usually comes later, from wrkwin.laysOutPage.
    function startDiagram() {
        // page-layout.js replaces the first two, when it fits the diagram to
        // the window
        stdMod.bgImgOffset = 0;
        stdMod.bgImgW = 1000;
        stdMod.simSceSvg_narrowestAsp =
            sconf.innerMediaHeight / sconf.innerMediaWidth;

        if (!haz(sconf, 'diagramPannerDisabled')) {
            sDomF.addDiagramPanner();
        }
        stdMod.media_upcreate = ssF.media_upcreate_generic;
        stdMod.model8media_upcreate = () => {
            stdMod.model_upcreate();
            stdMod.media_upcreate();
        };
        addPointDraggers();

        // keeps some pages from opening scrolled down, without their header
        sDomN.currentPageButton$.attr('tabindex', '0');

        stdMod.init_model_parameters();
        ssF.prepareSubessay();
        if (!sconf.skipGenDragList) {
            sDomF.startDragging();
        }
        if (fconf.sappId === 'b1sec1lemma9' || fconf.sappId === 'b1sec1lemma10') {
            // these two add their own draggers, to shapes already drawn
            stdMod.media_upcreate();
            stdMod.initDragModel(stdMod.medD8D);
        }

        // while the reader drags, draws at most every 20 ms
        stdMod.model8media_upcreate = ns.throttle(stdMod.model8media_upcreate, 20);
        ssF.mediaModelInitialized = true;
    }


    // Makes the points draggable which have draggableX or draggableY.
    // A page can limit where a point goes with rg[pname].acceptPos.
    function addPointDraggers() {
        eachprop(rg, (point, pname) => {
            const draggableX = haz(point, 'draggableX');
            const draggableY = haz(point, 'draggableY');
            if (!draggableX && !draggableY) return;
            sDomF.addPointDragger({
                pname,
                acceptPos: haz(point, 'acceptPos') || (newPos => {
                    // newPos keeps the coordinate which can't be dragged
                    if (draggableX) {
                        point.pos[0] = newPos[0];
                    } else {
                        newPos[0] = point.pos[0];
                    }
                    if (draggableY) {
                        point.pos[1] = newPos[1];
                    } else {
                        newPos[1] = point.pos[1];
                    }
                    return true;
                }),
            });
        });
    }
})();
