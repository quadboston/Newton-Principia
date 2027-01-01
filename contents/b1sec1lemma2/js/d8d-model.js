// //\\// application-level d8d module
(function () {
    var { sn, mat, d8dp, fapp, sconf, sDomF,
        stdMod, } = window.b$l.apptree({});
    var stdL2       = sn('stdL2', fapp);
    var dataregs    = sn('dataregs', stdL2);
    var gui         = sn('gui', stdL2);
    var guiup       = sn('guiUpdate', gui);
    var appstate    = sn('appstate', stdL2);

    //the circle of the draggable point set last
    let circleAbove = null;
    gui.createDragModel = createDragModel;
    return;


    function createDragModel() {
        stdMod.dragArea = d8dp.createDragArea({
            element: stdMod.simScene,
            findDragger,
            arrowsPosition: ({ x, y }) => sDomF.mediaToCss([x, y]),
        });
        Object.values(dataregs).forEach(dr => {
            setDragPoints(dr);
        });
    }

    function setDragPoints(dr) {
        //In terms of drag priority see "findDragger" function for more.

        ///Points on x-axis, on the base of the figure.
        if (dr.BASE_PT_DRAGGERS_ENABLED) {
            const bplist =  dr.basePts.list;
            const DRAGGABLE_BASE_POINTS = sconf.DRAGGABLE_BASE_POINTS;
            const iMax = Math.min(bplist.length, DRAGGABLE_BASE_POINTS);
            for (let ix = 1; ix < iMax; ix++) {
                setPoint(dr, bplist[ix]);
            }
        }

        dr.ctrlPts.list.forEach((pointWrap) => {
            setPoint(dr, pointWrap);
        });

        Object.values(dr.transforms.pts).forEach((pointWrap) => {
            setPoint(dr, pointWrap);
        });
    }


    function setPoint(dr, pointWrap) {
        pointWrap.datareg = dr;
        const { type, draggableX, draggableY } = pointWrap;
        const orientation =
            type === 'base' ? 'axis-x' :
            type !== 'trans' ? 'rotate' :
            draggableX && draggableY ? 'rotate' :
            draggableY ? 'axis-y' : 'axis-x';
        stdMod.dragArea.addDragger({
            point: pointWrap,
            onDrag,
            achieved: { x: pointWrap.x, y: pointWrap.y },
            arrows: { color: sDomF.getFixedColor('given'), orientation },
        });
        //where points coincide, findDragger picks the one set first, so the
        //first is on top and each of the others is just below the one before
        stdMod.svgScene.insertBefore(pointWrap.dom, circleAbove);
        circleAbove = pointWrap.dom;
    }


    function onDrag({ stage, move, point }) {
        if (stage === 'down') {
            sDomF.hideBookPicture();
            point.achieved.achieved.x = point.x;
            point.achieved.achieved.y = point.y;
        } else if (stage === 'move') {
            if (point.type === 'base') {
                move2js(point, [move[0], 0], point.achieved);
            } else {
                //reshapes the curve
                move2js(point, move, point.achieved);
            }
            guiup.xy2shape(point.dom, "cx", point.x, "cy", point.y);
            stdMod.model8media_upcreate();
        }
    }


    //====================
    // //\\ finds dragger
    //====================
    ///Gets movable and visible point which is closest to mousePoint.
    function findDragger(cssPos, draggers) {
        const mousePoint = sDomF.cssToMedia(cssPos);
        let closest = null;
        draggers.forEach(dragger => {
            closest = findClosestPoint(closest, mousePoint, dragger);
        });
        return closest ? closest.dragger : null;
    }
    function findClosestPoint(closest, mousePoint, dragger) {
        var pointWrap = dragger.point;
        var DRAGGER_TOLERANCE = sconf.DRAGGER_TOLERANCE;

        if (
            //.excludes excess of non-used points
            pointWrap.type === 'base' && pointWrap.index >= sconf.basesN
        ) {
            return closest;
        }
        //.already in sync
        //sconf.modorInPicY + sconf.pictureActiveArea - mousePoint[1];

        var tdX = Math.abs(mousePoint[0] - pointWrap.x);
        var tdY = Math.abs(mousePoint[1] - pointWrap.y);
        var td  = Math.max(tdX, tdY);
        if (td <= DRAGGER_TOLERANCE) {
            if (!closest || closest.td > td) {
                closest = { td, dragger };
            }
        }
        return closest;
    }
    //====================
    // \\// finds dragger
    //====================


    //======================================
    // //\\ event to js
    //======================================
    function move2js(pointWrap, move, ach) {
        const scale = sDomF.mediaUnitsPerCssPixel();
        const newX = ach.achieved.x + move[0]*scale;
        const newY = ach.achieved.y + move[1]*scale;
        const item = pointWrap;
        const index = item.index;
        const dr = item.datareg;
        const ctrlPts = dr.ctrlPts;
        const ptsUntransformed = ctrlPts.untransformed;
        const DRAGGABLE_END_POINTS = ctrlPts.DRAGGABLE_END_POINTS;
        appstate.movingBasePt = false;//Default

        if ("ctrl" === item.type) {
            //Curve control points
            //Calculate new un-transformed position.
            const posNew = stdMod.Txy_2_xy(dr, [newX, newY]);


            //Constrain x value if needed.
            if (!DRAGGABLE_END_POINTS) {
                const minX = ptsUntransformed[0].x;
                const maxX = ptsUntransformed[ptsUntransformed.length-1].x
                    - sconf.HORIZONTAL_CONSTRAINT;

                if (posNew[0] < minX)
                    posNew[0] = minX;
                if (posNew[0] > maxX)
                    posNew[0] = maxX;
            }

            //Prevent the y value from passing the following constraint.
            if (!DRAGGABLE_END_POINTS) {
                const yLine = yOffsetSlopeConstraint(dr, posNew[0]);
                if (posNew[1] > yLine)
                    posNew[1] = yLine;
            }


            //Update stored un-transformed control point position.
            const pos = ptsUntransformed[index];
            if (pos) {
                pos.x = posNew[0];
                pos.y = posNew[1];
            }

            //Update dragger transformed position.
            const posNewT = stdMod.xy_2_Txy(dr, posNew);
            item.x = posNewT[0];
            item.y = posNewT[1];
        } else if ("trans" === item.type) {
            //Transform points
            if (item.draggableX)
                item.x = newX;
            if (item.draggableY)
                item.y = newY;

            stdMod.recalculateAndStoreTransforms(dr);
        } else if (index > 0 && index < sconf.basesN) {
            //Base points
            // //\\ limitifies newX by dom-neighbors
            var PAD         = sconf.BASE_POINTS_REPELLING_DISTANCE;
            var lst         = dr.basePts.list;
            var itemM       = lst[index];   //middle
            var itemL       = lst[index-1]; //left
            var itemR       = lst[index+1]; //right

            const minX = itemL.x + PAD;
            const maxX = itemR.x - PAD;

            const xConstrained = Math.min(Math.max(newX, minX), maxX);
            //Ensure the constrained value is in bounds before moving the
            //handle.  Otherwise when the number of bases is large, it's
            //possible that it can be out of bounds, which can cause the
            //rectangles to get reversed.
            if (xConstrained < minX || xConstrained > maxX)
                return;
            // \\// limitifies newX by dom-neighbors

            // //\\ applies newX to js-model
            itemM.x = xConstrained;
            dr.partitionWidths[index-1] = itemM.x - itemL.x;
            dr.partitionWidths[index]   = itemR.x - itemM.x;
            // \\// applies newX to js-model

            //. todo: plays only in function updatePts(dr, i, x) ... what for?
            appstate.movingBasePt = true;
        }
        return item;
    }
    //======================================
    // \\// event to js
    //======================================


    function yOffsetSlopeConstraint(dr, x) {
        //Computes y coordinate of a sloped line offset from figure bottom.

        //When the right side of the figure’s curve is very low and flat,
        //the area under it becomes small.  This leads to jumping issues
        //where the algorithm that automatically adjusts rectangle widths
        //can jump between different possible solutions.
        //
        //Slope...
        //Constraining the curve control points to be above a sloped line
        //helps keep the this area on the larger side, which is helpful to
        //reduce jumping.
        //
        //Offset...
        //Suppose there are two control points (1, 2) excluding the end
        //points.  When point 1 is moved towards the top of the screen, the
        //size of this area decreases.  Adding offset to the slope
        //constraint keeps point 2 further from the bottom of the figure,
        //which helps keep this area large.

        const ptsUntransformed = dr.ctrlPts.untransformed;
        const ptLast = ptsUntransformed[ptsUntransformed.length - 1];

        const andleRad = mat.degToRad(sconf.SLOPE_CONSTRAINT_ANGLE_DEG);
        const offset = sconf.SLOPE_CONSTRAINT_OFFSET;

        //Amount to move in the y direction per x
        const slope = Math.tan(andleRad);

        const ySlopedLine = ptLast.y - slope * (ptLast.x - x);
        return ySlopedLine - offset;
    }
})();
