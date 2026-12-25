(function () {
    var { ssF, sDomF, toreg, rg, } =
        window.b$l.apptree({ stdModExportList: { allPathRacks_2_unseenSVGs, }, });
    return;


    ///this fun. completes the split model and media code,
    function allPathRacks_2_unseenSVGs() {
        var drawsLine = ssF.drawsLine;
        var drawsTriangle = ssF.drawsTriangle;

        var path            = rg.path.pos;
        var pathRacks       = rg.pathRacks.pathRacks;
        //=======================================================
        // //\\ spawns path to
        //      path "rgPoints", Kepler-triangles, free-triangles
        //=======================================================
        path.forEach((pt, pix) => {
            //---------------------------------------------------------
            // //\\ placifies keplerTriangles
            //---------------------------------------------------------
            if (pix > 0) {
                const kix           = pix-1;
                const pkey          = 'kepltr-' + kix;

                //Add the following classes as required so that the
                //those triangles can be highlighted.
                let cssCls = '';
                switch (pix) {
                    case 1: cssCls += 'tp-_s_a_b'; break;
                    case 2: cssCls += 'tp-_s_b_c'; break;
                    case 3: cssCls += 'tp-_s_c_d'; break;
                    case 4: cssCls += 'tp-_s_d_e'; break;
                    case 5: cssCls += 'tp-_s_e_f'; break;
                }
                //Set the following class to either odd or even, to set
                //the color and for highlighting.
                const tpclass = pix % 2 ?
                      'kepler-triangle-odd' : 'kepler-triangle-even';

                //sets up model vertices for triangle
                // paints Kepler's triangles rg[pkey] along the path:
                // /media-model/polygons.js::ssF.drawsTriangle()
                // based on "triang = rg[ pkey ]"
                drawsTriangle(
                    pkey,
                    cssCls,
                    tpclass,
                );
            }
            //---------------------------------------------------------
            // \\// placifies keplerTriangles
            //---------------------------------------------------------
        });


        //---------------------------------------------------------
        // //\\ path to spatial-model-forces
        //      and media-forces
        //---------------------------------------------------------
        path.forEach((pt, pix) => {
            //forces master-index offset is pi = 1 and
            //identified with key 'kepltr-' + (pi-1)
            if (pix > 0) {
                //*****************************************
                // //\\ paints forces attached to B, C, ...
                //*****************************************
                var kix = pix-1;
                var fkey = 'force-' + kix;
                var fview = toreg(fkey)();

                //----------------------------------
                // //\\ makes red line segments for force
                //      attached to points C, D, E, ...
                //      not a sagittae,
                //----------------------------------
                var wwpname = fkey+'-applied';
                let pcolor = sDomF.getFixedColor('forceColor')
                toreg(wwpname)
                    ({ undisplay: true })

                    ////patch for purpose of drawing a vector tip
                    ('vectorTipIx', 1)
                    ('tipFraction', 0.4)
                    ('pcolor', pcolor)
                    ('tipFill', pcolor)
                    ();
                drawsLine(
                    wwpname,
                    fview.pivots.map(({ pos }) => ({ pos })),
                    {
                        cssClass: 'tostroke tp-' + wwpname,
                        'stroke-width': 3,
                        tpclass: 'forceColor',
                    }
                );
                //----------------------------------
                // \\// makes red line segments for force
                // \\// paints forces attached to B, C, ...
                //*****************************************
            }
        });
        //---------------------------------------------------------
        // \\// path to spatial-model-forces
        //---------------------------------------------------------


        //-------------------------------------------------
        // //\\ real path line segment,
        //      apparently, segment after applying the force
        //-------------------------------------------------
        pathRacks.forEach((prack, pix) => {
            if (pix === pathRacks.length - 1) return;
            var wwpname = 'pathSegment-' + pix;
            toreg(wwpname)({ undisplay: true });
            drawsLine(
                wwpname,
                [{ pos: prack.pos }, { pos: pathRacks[pix+1].pos }],
                {
                    cssClass: 'tostroke',
                    tpclass: 'bodyColor',
                    'stroke-width': 4
                }
            );
        });
        //-------------------------------------------------
        // \\// real path line segment
        //-------------------------------------------------
    }
})();
