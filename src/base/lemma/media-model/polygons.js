(function () {
    var {
        ns, $$, sv,
        sconf, ssF, sDomF, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            namesArr_2_svgpoly,
            paintTriangle,
        },
    });
    var ownProp = Object.prototype.hasOwnProperty;
    return;


    ///master function for polygons
    function namesArr_2_svgpoly(
        pNames,
        cssClass,
        undisplay,   //optional
        tostroke,
    ) {
        var pName = pNames.join('');
        var pivots = pNames.map(pname => rg[pname].medpos);
        pivots.push(pivots[0]);

        //todm ... this is so complex bs. we have to modify legacy code
        tostroke = typeof tostroke === 'undefined' ?
                        'tostroke ' : (
                            tostroke ? 'tostroke ' : ''
                        );
        var attr = {
            cssClass: tostroke + 'thickable' +
                              (cssClass ? ' ' + cssClass : ''),
           'stroke-width': 2,
        };
        var tpclass = sDomF.toCssIdentifier(
                      pName
        );
        var cssClass    = attr['cssClass'] + ' ';
        var stroke      = sDomF.getFixedColor(tpclass);
        var strokeWidth = attr['stroke-width'];
        var poly        = toreg(pName)();
        if (typeof undisplay !== 'undefined' && undisplay !== null) { //was a bug
            poly.undisplay = undisplay;
        }
        poly.pname      = pName;
        poly.pivotNames = pNames.concat(); //clones array
        poly.pNames     = pNames;
        poly.poly_2_updatedPolyPos8undisplay = poly_2_updatedPolyPos8undisplay;
        poly.finalCssClass = cssClass + 'tp-' + tpclass;
        poly.svgel = sv.polyline({
            svgel: ns.haz(poly, 'svgel'),
            stroke,
            parent: stdMod.mmedia,
            pivots,
            'stroke-width': strokeWidth * sconf.thickness,
        });
        poly.svgel$ = $$.$(poly.svgel)
            .toggleClass('undisplay', ns.haz(poly, 'undisplay'))
            .cls(poly.finalCssClass)
            ;
        return poly;
    }
    //==============================================
    // \\// Adds DOM and decorations to pointRack
    //==============================================

    ///this paints green free Kepler triangles, and
    ///had to be called after media_upcreate_basic to refresh
    ///these triangles after media rescaled,
    ///
    ///api: poly is "this",
    ///does update "undisplay",
    function poly_2_updatedPolyPos8undisplay() {
        var poly = this;
        var pNames = poly.pNames;
        var pivots = pNames.map(pname => rg[pname].medpos);
        pivots.push(pivots[0]);
        poly.svgel = sv.polyline({
            svgel: poly.svgel,
            pivots,
        });
        poly.svgel$.toggleClass('undisplay', ns.haz(poly, 'undisplay'));
    }

    //==========================================
    // //\\ paints svg triangles
    //==========================================
    ///Input:   triang = rg[ triangleId ]
    ///         triang.vertices
    ///         cssCls can be for 'logic_phase--proof'
    function paintTriangle(triangleId, cssCls, tpclass) {
        var triang = rg[triangleId];
        var mod2inn = ssF.mod2inn;
        var vertices = triang.vertices.map(pos => {
            return mod2inn(pos,);
        });
        var dressed = ownProp.call(triang, 'shapeIsAlreadyDressed');
        if (!dressed) {
            var svgarg = {
                pivots: vertices,
                parent: stdMod.mmedia,
            };

            //important: use triang.svgel = ...
            //           not like triang.mediael = ...
            triang.svgel = sv.polyline(svgarg);
            triang.svgel$ = $$.$(triang.svgel);

            var tpclass = sDomF.toCssIdentifier(tpclass);
            cssCls = cssCls ? ' ' + cssCls + ' ' : ' ';
            $$.$(triang.svgel).cls('tofill' + cssCls + 'tp-' + tpclass);
        } else {
            sv.updatePolyline({
                    pivots: vertices,
                    svgel: triang.svgel,
            });
        }
        triang.shapeIsAlreadyDressed = true;
        triang.svgel$.toggleClass('undisplay', ns.haz(triang, 'undisplay'));
        return triang;
    }
    //==========================================
    // \\// paints svg triangles
    //==========================================
})();
