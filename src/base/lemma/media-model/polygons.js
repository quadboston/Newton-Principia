// Polygons and triangles: draws them as svg polylines.
(function () {
    const {
        $$, sv, haz,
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
        polygon.svgel = sv.polyline({
            stroke: sDomF.getFixedColor(topicId),
            parent: stdMod.mmedia,
            pivots: closedOutline(polygon),
            'stroke-width': 2,
        });
        polygon.svgel$ = $$.wrap(polygon.svgel)
            .toggleClass('undisplay', haz(polygon, 'undisplay'))
            .addClass(cssClass + ' tp-' + topicId);
        return polygon;
    }

    // moves the polygon to the current positions of its corners
    function updatesPolygon(polygon) {
        sv.polyline({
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
            sv.updatePolyline({ pivots, svgel: triangle.svgel });
        } else {
            triangle.svgel = sv.polyline({ pivots, parent: stdMod.mmedia });
            triangle.svgel$ = $$.wrap(triangle.svgel)
                .addClass(`tofill ${cssClass} tp-${sDomF.toCssIdentifier(topicId)}`);
        }
        triangle.svgel$.toggleClass('undisplay', haz(triangle, 'undisplay'));
        return triangle;
    }
})();
