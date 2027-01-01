//Shows the reader that the orbit is unsolvable: no force toward S can move a
//body along the curve, because S is on the curve's tangent at some point.
//builds-orbit.js finds those points, ssD.foldPoints, and sets ssD.solvable
//and the message.
(function () {
    const {
        sconf, ssD, rg,
    } = window.b$l.apptree({
        stdModExportList: {
            markUnsolvablePoints,
            hideShapesWhileUnsolvable,
            restoreHiddenShapes,
            keepGraphYRangeWhileUnsolvable,
        },
    });
    //the graph's y range when the orbit was last solvable
    let lastSolvableYRange = null;
    return;


    //marks the points where the orbit is unsolvable, draws a line from S to
    //the last one, and shows the message; hides all of these when there are
    //no such points
    function markUnsolvablePoints() {
        const points = ssD.foldPoints;
        //when there are more points than markers, none is marked
        const markers = sconf.originalPoints.foldPoints;
        const markedCount = points.length <= markers.length ? points.length : 0;
        markers.forEach((_, i) => {
            const marker = rg['foldPoints-' + i];
            marker.undisplay = i >= markedCount;
            if (!marker.undisplay) {
                marker.pos = points[i];
            }
        });

        const isUnsolvable = points.length > 0;
        const line2 = rg.errorMessageLine2; //only prop 6 has a second line
        if (isUnsolvable) {
            const [x, y] = points[points.length - 1];
            rg.nonSolvablePoint.pos[0] = x;
            rg.nonSolvablePoint.pos[1] = y;
            rg.errorMessage.caption = ssD.nonSolvablePointCaption;
            if (line2) {
                line2.caption = ssD.nonSolvablePointCaption2;
            }
        }
        rg.nonSolvablePoint.undisplay = !isUnsolvable;
        rg['S,nonSolvablePoint'].undisplay = !isUnsolvable;
        rg.errorMessage.undisplay = !isUnsolvable;
        if (line2) {
            line2.undisplay = !isUnsolvable || !ssD.nonSolvablePointCaption2;
        }
    }


    //hides the shapes with these names, and Q's drag handle, while the orbit
    //is unsolvable, and restores them when it's solvable again
    function hideShapesWhileUnsolvable(names) {
        if (ssD.solvable) {
            restoreHiddenShapes();
        } else if (!ssD.stashedVisibility) {
            ssD.stashedVisibility = {
                shapes: names.map(name => [name, rg[name].undisplay]),
                hidesQHandle: rg.Q.hideD8Dpoint,
            };
            names.forEach(name => { rg[name].undisplay = true; });
            rg.Q.hideD8Dpoint = true;
        }
    }

    function restoreHiddenShapes() {
        const stashed = ssD.stashedVisibility;
        if (!stashed) return;
        stashed.shapes.forEach(([name, undisplay]) => {
            rg[name].undisplay = undisplay;
        });
        rg.Q.hideD8Dpoint = stashed.hidesQHandle;
        ssD.stashedVisibility = null;
    }


    //an unsolvable orbit's forces are invalid, so the graph's y axis keeps
    //its range from when the orbit was last solvable; graphArg is the
    //argument of drawsGraph
    function keepGraphYRangeWhileUnsolvable(graphArg) {
        if (ssD.solvable) {
            const { yMin, yMax } = graphArg;
            lastSolvableYRange = { yMin, yMax };
        } else if (lastSolvableYRange) {
            Object.assign(graphArg, lastSolvableYRange);
        }
    }
})();
