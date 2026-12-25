(function () {
    const { ns, ssF, sDomF, toreg, rg, } =
        window.b$l.apptree({ stdModExportList: {
            registersPathShapes,
            drawsPathShapes,
            drawsSAndV,
        }, });
    return;


    //indices
    //coinside with paths for
    // rg.pathPoints.pathPoints
    //      'pathSegment-' + pointIx
    // rg.speeds.vect

    //indices late by one unit for
    // rg.impulses.vectors
    // rgOblects: 'triangle-' + stepIx;

    //indices late by two units for
    // rg.freePath.pos
    ///at current ver, runs at every model_upcreate
    function registersPathShapes() {
        const S               = rg.S.pos;
        const path            = rg.path.pos;

        //this array feels uselees, it clones path.pos into pt,
        //  it serves for pivots for "real path line segment" with
        //      'pathSegment-' + pointIx
        const pathPoints       = rg.pathPoints.pathPoints;
        const dt              = rg.dtSlider.value;

        path.forEach((pt, pointIx) => {
            pathPoints[pointIx] = { pos: pt };

            //---------------------------------------------------------
            // //\\ placifies keplerTriangles
            //---------------------------------------------------------
            if (pointIx > 0) {
                const stepIx = pointIx-1;
                const pkey = 'triangle-' + stepIx;
                const ktr = toreg(pkey)({ undisplay: true })();
                //sets up model vertices for triangle
                ktr.vertices = [path[pointIx-1], path[pointIx], S];
            }
            //---------------------------------------------------------
            // \\// placifies keplerTriangles
            //---------------------------------------------------------
        });

        //---------------------------------------------------------
        // //\\ path to spatial-model-forces
        //      and media-forces
        //---------------------------------------------------------
        const fvectors    = rg.impulses.vectors;
        path.forEach((pt, pointIx) => {
            //forces master-index offset is pi = 1 and
            //identified with key 'triangle-' + (pi-1)
            if (pointIx < 1) return;

            //*****************************************
            // //\\ paints forces attached to B, C, ...
            //*****************************************
            const stepIx = pointIx-1;
            const fkey = 'force-' + stepIx;
            const fview = toreg(fkey)();
            //bare position at the base of force
            const pos0 = path[pointIx];
            //applies force to pos0: just bare position
            const pos1 = [
                ////we really draw paths, not forces
                pos0[0]+fvectors[stepIx][0] * dt,
                pos0[1]+fvectors[stepIx][1] * dt,
            ];
            fview.pivots = [{ pos: pos0 }, { pos: pos1 }];
            //makes red line segments for force
            toreg(fkey+'-applied')({ undisplay: true })();

            //----------------------------------------
            // //\\ recalculates decorational Z, V pos
            //----------------------------------------
            if (pointIx === 1) {
                ns.paste(rg.V.pos, pos1);
            }
            if (pointIx === 4) {
                ns.paste(rg.Z.pos, pos1);
            }
            //----------------------------------------
            // \\// recalculates decorational Z, V pos
            // \\// paints forces attached to B, C, ...
            //*****************************************
        });
        //---------------------------------------------------------
        // \\// path to spatial-model-forces
        //---------------------------------------------------------

        //-------------------------------------------------
        // //\\ real path line segment,
        //-------------------------------------------------
        pathPoints.forEach((prack, pointIx) => {
            if (pointIx === pathPoints.length - 1) return;
            toreg('pathSegment-' + pointIx)({ undisplay: true })();
        });
        //-------------------------------------------------
        // \\// real path line segment
        //-------------------------------------------------
    }

    ///this fun. completes the split model and media code,
    function drawsPathShapes() {
        const drawsLine = ssF.drawsLine;
        const drawsTriangle = ssF.drawsTriangle;

        const path            = rg.path.pos;
        const pathPoints       = rg.pathPoints.pathPoints;
        //=======================================================
        // //\\ spawns path to
        //      path "rgPoints", Kepler-triangles, free-triangles
        //=======================================================
        path.forEach((pt, pointIx) => {
            //---------------------------------------------------------
            // //\\ placifies keplerTriangles
            //---------------------------------------------------------
            if (pointIx > 0) {
                const stepIx           = pointIx-1;
                const pkey          = 'triangle-' + stepIx;

                //Add the following classes as required so that the
                //those triangles can be highlighted.
                let cssCls = '';
                switch (pointIx) {
                    case 1: cssCls += 'tp-_s_a_b'; break;
                    case 2: cssCls += 'tp-_s_b_c'; break;
                    case 3: cssCls += 'tp-_s_c_d'; break;
                    case 4: cssCls += 'tp-_s_d_e'; break;
                    case 5: cssCls += 'tp-_s_e_f'; break;
                }
                //Set the following class to either odd or even, to set
                //the color and for highlighting.
                const tpclass = pointIx % 2 ?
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
        path.forEach((pt, pointIx) => {
            //forces master-index offset is pi = 1 and
            //identified with key 'triangle-' + (pi-1)
            if (pointIx > 0) {
                //*****************************************
                // //\\ paints forces attached to B, C, ...
                //*****************************************
                const stepIx = pointIx-1;
                const fkey = 'force-' + stepIx;
                const fview = toreg(fkey)();

                //----------------------------------
                // //\\ makes red line segments for force
                //      attached to points C, D, E, ...
                //      not a sagittae,
                //----------------------------------
                const wwpname = fkey+'-applied';
                const pcolor = sDomF.getFixedColor('forceColor')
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
        pathPoints.forEach((prack, pointIx) => {
            if (pointIx === pathPoints.length - 1) return;
            const wwpname = 'pathSegment-' + pointIx;
            toreg(wwpname)({ undisplay: true });
            drawsLine(
                wwpname,
                [{ pos: prack.pos }, { pos: pathPoints[pointIx+1].pos }],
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

    function drawsSAndV() {
        //==========================================
        // //\\ S to media
        //      "Wrong code". Does not match this sub
        //      definition.
        //==========================================
        ['S'].forEach(pname => {
            ssF.drawsPoint(
                pname,
                {
                    cssClass: 'tofill tostroke',
                }
            );
        });
        //==========================================
        // \\// S to media
        //==========================================

        //-------------------------------------------------
        // //\\ updates medpos and svg el for point V to slide
        //      , needed only if we redesign force handles by
        //      making them in arbitrary time position and not
        //      in point B,
        //-------------------------------------------------
        ssF.drawsPoint(
            'V',
            {
                'fill': sDomF.getFixedColor('forceColor'),
                'stroke': sDomF.getFixedColor('forceColor'),
                r: 5,
            }
        );
        //-------------------------------------------------
        // \\// updates medpos and svg el for point V to slide
        //-------------------------------------------------
    }
})();
