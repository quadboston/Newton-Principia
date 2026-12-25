/*
 * Apparently, the role of this module is to reserve rg-names for the subdetails
 * of geo objects. Not for the racks of path.
 * Possibly redundant module. Using toreg, all this job can go to
 * following value assigners.
 * Or, following value assignems can use rg.XXX = instead of toreg.
*/
(function () {
    const {
        ns, toreg, rg,
    } = window.b$l.apptree({ stdModExportList: {
            path2rgModelPlaceholders__I,
        },
    });
    return;


    //indices
    //coinside with paths for
    // rg.pathRacks.pathRacks
    //      'pathSegment-' + pix
    // rg.speeds.vect

    //indices late by one unit for
    // rg.impulses.vectors
    // rgOblects: 'kepltr-' + kix;

    //indices late by two units for
    // rg.freePath.pos
    ///at current ver, runs at every model_upcreate
    function path2rgModelPlaceholders__I() {
        var S               = rg.S.pos;
        var path            = rg.path.pos;

        //this array feels uselees, it clones path.pos into pt,
        //  it serves for pivots for "real path line segment" with
        //      'pathSegment-' + pix
        var pathRacks       = rg.pathRacks.pathRacks;
        var dt              = rg.rgslid_dt.val;

        path.forEach((pt, pix) => {
            pathRacks[pix] = { pos: pt };

            //---------------------------------------------------------
            // //\\ placifies keplerTriangles
            //---------------------------------------------------------
            if (pix > 0) {
                var kix = pix-1;
                var pkey = 'kepltr-' + kix;
                var ktr = toreg(pkey)({ undisplay: true })();
                //sets up model vertices for triangle
                ktr.vertices = [path[pix-1], path[pix], S];
            }
            //---------------------------------------------------------
            // \\// placifies keplerTriangles
            //---------------------------------------------------------
        });

        //---------------------------------------------------------
        // //\\ path to spatial-model-forces
        //      and media-forces
        //---------------------------------------------------------
        var fvectors    = rg.impulses.vectors;
        path.forEach((pt, pix) => {
            //forces master-index offset is pi = 1 and
            //identified with key 'kepltr-' + (pi-1)
            if (pix < 1) return;

            //*****************************************
            // //\\ paints forces attached to B, C, ...
            //*****************************************
            var kix = pix-1;
            var fkey = 'force-' + kix;
            var fview = toreg(fkey)();
            //bare position at the base of force
            var pos0 = path[pix];
            //applies force to pos0: just bare position
            var pos1 = [
                ////we really draw paths, not forces
                pos0[0]+fvectors[kix][0] * dt,
                pos0[1]+fvectors[kix][1] * dt,
            ];
            fview.pivots = [{ pos: pos0 }, { pos: pos1 }];
            //makes red line segments for force
            toreg(fkey+'-applied')({ undisplay: true })();

            //----------------------------------------
            // //\\ recalculates decorational Z, V pos
            //----------------------------------------
            if (pix === 1) {
                ns.paste(rg.V.pos, pos1);
            }
            if (pix === 4) {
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
        pathRacks.forEach((prack, pix) => {
            if (pix === pathRacks.length - 1) return;
            toreg('pathSegment-' + pix)({ undisplay: true })();
        });
        //-------------------------------------------------
        // \\// real path line segment
        //-------------------------------------------------
    }
})();
