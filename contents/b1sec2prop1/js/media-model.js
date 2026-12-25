// The diagram's own steps in drawing, which media-upcreate.js calls before
// and after it draws the lines and points of points-and-lines.js.
(function () {
    const {
        ssF, sDomF, rg, stdMod,
    } = window.b$l.apptree({
        stdModExportList: {
            media_upcreate___before_basic,
            media_upcreate___after_basic,
            subessayLaunch_definedInLemma_after_model_upcreate,
        },
    });
    let isOrdered = false;
    return;


    function media_upcreate___before_basic() {
        // a captured state may tell whether the book's diagram shows
        if (rg.isModelRevealed) {
            sDomF.hideBookPicture();
        } else {
            sDomF.showBookPicture();
        }

        stdMod.countsSteps();
        stdMod.placesPerpendicular();
        stdMod.showsShapes();
        stdMod.drawsPath();
        drawsSAndV();
        stdMod.updatesSliders();
        stdMod.updatesLegend();
        ssF.mediaModelInitialized = true;
    }

    // S and V are first drawn here, with a look of their own;
    // V is under the lines
    function drawsSAndV() {
        ssF.drawsPoint('S', { cssClass: 'tofill tostroke' });
        ssF.drawsPoint('V', { r: 5 });
    }

    function media_upcreate___after_basic() {
        stdMod.updatesPolygons();
        if (isOrdered) return;

        // the first time, puts some shapes on top of the others
        putsInFront('S');
        const Bc = rg.Bc.svgel;
        Bc.parentNode.prepend(Bc);
        stdMod.putsPathInFront();
        ['B', 'C', 'D', 'E', 'F'].forEach((name, stepIx) => {
            putsInFront(name);
            // the white disc of the force's handle
            putsInFront(`forceTip-${stepIx}-kernel`);
        });
        isOrdered = true;
    }

    function putsInFront(name) {
        const { svgel } = rg[name];
        svgel.parentNode.appendChild(svgel);
    }

    // Each tab and corollary starts with the book's diagram, if that is turned
    // on. After the reader has moved something, the two no longer match.
    function subessayLaunch_definedInLemma_after_model_upcreate() {
        if (!stdMod.bookPicture.hasImage) return;
        if (rg.isMovedByReader) {
            sDomF.hideBookPicture();
        } else {
            sDomF.showBookPicture();
        }
    }
})();
