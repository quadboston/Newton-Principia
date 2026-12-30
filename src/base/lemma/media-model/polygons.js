// Polygons and triangles: draws them as svg polylines.
(function () {
    const {
        $$, nssvg, haz,
        ssF, sDomF, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            drawsPolygon,
            updatesPolygon,
            drawsTriangle,
        },
    });
    return;


    // Draws the polygon with corners at the points pivotNames and registers
    // it under their joined names, "ABCV". Its undisplay property hides it.
    function drawsPolygon(pivotNames, cssClass) {
        const name = pivotNames.join('');
        const topicId = sDomF.toCssIdentifier(name);
        const polygon = toreg(name)();
        polygon.pname = name;
        polygon.pivotNames = pivotNames;
        polygon.svgel = nssvg.polyline({
            stroke: sDomF.getFixedColor(topicId),
            parent: stdMod.svgScene,
            pivots: closedOutline(polygon),
        });
        polygon.svgel$ = $$.wrap(polygon.svgel)
            .toggleClass('undisplay', haz(polygon, 'undisplay'))
            .addClass(cssClass + ' tp-' + topicId);
        return polygon;
    }

    // moves the polygon to the current positions of its corners
    function updatesPolygon(polygon) {
        nssvg.updatePolyline({
            svgel: polygon.svgel,
            pivots: closedOutline(polygon),
        });
        polygon.svgel$.toggleClass('undisplay', haz(polygon, 'undisplay'));
    }

    function closedOutline({ pivotNames }) {
        const corners = pivotNames.map(pname => rg[pname].medpos);
        return [...corners, corners[0]];
    }


    // Draws the triangle rg[name], or updates it.
    // Its corners are the model positions rg[name].vertices.
    // topicId: the topic the triangle is highlighted with.
    function drawsTriangle(name, cssClass, topicId) {
        const triangle = rg[name];
        const pivots = triangle.vertices.map(ssF.modelToMedia);
        if (haz(triangle, 'svgel')) {
            nssvg.updatePolyline({ pivots, svgel: triangle.svgel });
        } else {
            triangle.svgel = nssvg.polyline({ pivots, parent: stdMod.svgScene });
            triangle.svgel$ = $$.wrap(triangle.svgel)
                .addClass(`tofill ${cssClass} tp-${sDomF.toCssIdentifier(topicId)}`);
        }
        triangle.svgel$.toggleClass('undisplay', haz(triangle, 'undisplay'));
        return triangle;
    }
})();
