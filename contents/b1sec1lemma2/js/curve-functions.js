(function () {
    var { sn, fapp, sconf, } = window.b$l.apptree({});

    var stdL2       = sn('stdL2', fapp);
    var study       = sn('study', stdL2);
    var numModel    = sn('numModel', stdL2);

    Object.assign(study, {
        calculates_microPoints,
    });

    Object.assign(numModel, {
        curveFun,
    });
    return;


    function curveFun(dr, x) {
        //Calculate y value of the curve using linear interpolation.
        const { points, sectionIndices } = dr.curveMicroPts;

        //If not enough points return default value
        if (points.length < 2)
            return 0;

        //If before left bound default to the following
        if (x < points[0][0])
            return points[0][1];

        //Determine which section contains the x value
        for (let i = 0; i < sectionIndices.length; i++) {
            const { indexStart, indexEnd } = sectionIndices[i];
            const xStart = points[indexStart][0];
            const xEnd = points[indexEnd][0];
            const xRange = xEnd - xStart;
            const countSegments = indexEnd - indexStart;

            if (x >= xStart && x < xEnd && xRange > 0 && countSegments > 0) {
                //Section found, determine which line segment contains x.  Note
                //spacing only equal within each section, not between sections.
                const xSpacing = xRange / countSegments;
                const index = indexStart + Math.floor((x - xStart) / xSpacing);
                if (index === indexEnd)
                    return points[indexEnd][1];

                //Interpolate and output y
                const ptL = points[index];
                const ptR = points[index + 1];

                const rise = (ptR[1] - ptL[1]);
                const run  = (ptR[0] - ptL[0]);
                const slope = run <= 0 ? 0 : rise / run;
                const y = ptL[1] + slope * (x - ptL[0]);
                return y;
            }
        }

        //Past right bound or that edge
        return points[points.length - 1][1];
    }


    function calculates_microPoints(dr) {
        //Calculate and store point data (line segments) that approximate the
        //curve for the input datareg.  The output is always a function (in a
        //math sense one y value per x value).


        const ptsUntransformed = dr.ctrlPts.untransformed;
        const DRAGGABLE_END_POINTS = dr.ctrlPts.DRAGGABLE_END_POINTS;
        const CURVE_SEGMENTS_APPROXIMATE = sconf.CURVE_SEGMENTS_APPROXIMATE;


        const sorted = copySortAdjustHandlePositions(ptsUntransformed,
            DRAGGABLE_END_POINTS);

        //Approximate line segment spacing for each section.
        const xStart = sorted[0].x;
        const xEnd = sorted[sorted.length - 1].x;
        const spacingApproximate = (xEnd - xStart) / CURVE_SEGMENTS_APPROXIMATE;


        const curveSections = curveSectionsForInterpolation(sorted);


        //Calculate line segments for each section and join them together.
        const mp = dr.curveMicroPts.points;
        const sectionIndices = dr.curveMicroPts.sectionIndices;
        mp.length = 0;
        sectionIndices.length = 0;

        curveSections.forEach((section, i) => {
            //Only add first handle pos for first section to avoid duplicates
            const points = finalLineSegmentDataForSection(section, (i === 0),
                spacingApproximate);
            if (points) {
                const indexStart = (i === 0 ? 0 : (mp.length - 1));
                mp.push(...points);
                const indexEnd = mp.length - 1;
                sectionIndices.push({ indexStart, indexEnd });
            }
        });

        //Calculate some figure data
        const fP = dr.figureParams;
        fP.minX = mp[0].x;
        fP.maxX = mp[mp.length - 1].x;
    }


    function copySortAdjustHandlePositions(ptsUntransformed,
        DRAGGABLE_END_POINTS) {
        //Make a copy of the handle positions, sort them by x value, and adjust
        //them to ensure the x values aren't the exact same (ultimately so the
        //curve will only have one y value for each x value).

        // //\\ Copy
        //Copies values rather than references, so modifications won't affect
        //the original.
        let copy = ptsUntransformed.map(p => ({ ...p }));
        // \\// Copy


        // //\\ Sort
        if (DRAGGABLE_END_POINTS) {
            copy = sortByX(copy);
        } else {
            //Exclude end points from sorting so they can't move by accident.
            const first = copy[0];
            const between = sortByX(copy.slice(1, -1));
            const last = copy[copy.length - 1];
            copy = [first, ...between, last];
        }
        // \\// Sort


        // //\\ Adjust
        const widthOriginal = copy[copy.length - 1].x - copy[0].x;

        //Adjust x values if they are the exact same or very close.
        const spacingMin = 0.01;
        for (let i = 1; i < copy.length; i++) {
            const xMin = copy[i - 1].x + spacingMin;
            //This can break their sorted order therefore check if less than
            //not just equal.
            if (copy[i].x <= xMin)
                copy[i].x = xMin;
        }

        //The above adjustment can result in one or more points moving slightly
        //beyond the right side of the figure.  Therefore scale them to ensure
        //the last x always lines up with that side.
        const widthCopy = copy[copy.length - 1].x - copy[0].x;
        if (widthCopy > 0) {
            const scaleWidth = widthOriginal / widthCopy;
            for (let i = 0; i < copy.length; i++)
                copy[i].x = copy[0].x + (copy[i].x - copy[0].x) * scaleWidth;
        }
        // \\// Adjust

        return copy;


        //Helper function
        function sortByX(array) {
            return array.sort((a, b) => a.x - b.x);
        }
    }


    function curveSectionsForInterpolation(sorted) {
        //Approximate each section of the curve (between and including each
        //pair of handle positions) with points (line segments) that will be
        //used later for interpolation.
        //
        //The sections are cubic curves that meet smoothly at the handles.
        //If each handle is lower than the one before, then the curve never
        //rises, and the same the other way round.  So the curve is monotonic
        //exactly when the handles are.

        //Number of line segments to approximate each section
        const steps = 50;

        const lengths = sorted.slice(1).map((p, i) =>
            Math.hypot(p.x - sorted[i].x, p.y - sorted[i].y));
        const slopesX = slopesAtHandles(sorted.map(p => p.x), lengths);
        const slopesY = slopesAtHandles(sorted.map(p => p.y), lengths);

        //A hollow curve would become nearly level at its right end.  In Lemma 4
        //this leaves so little height there that one rectangle takes up most of
        //the base.  So such a curve ends in the direction of a straight line.
        const last = lengths.length;
        const straightX = (sorted[last].x - sorted[last - 1].x) / lengths[last - 1];
        const straightY = (sorted[last].y - sorted[last - 1].y) / lengths[last - 1];
        if (Math.abs(slopesY[last]) < Math.abs(straightY)) {
            slopesX[last] = straightX;
            slopesY[last] = straightY;
        }

        return lengths.map((length, i) => {
            const pL = sorted[i];
            const pR = sorted[i + 1];
            const section = [];
            for (let step = 0; step <= steps; step++) {
                const t = step / steps;
                const x = cubicHermite(t, pL.x, pR.x,
                    slopesX[i] * length, slopesX[i + 1] * length);
                const y = cubicHermite(t, pL.y, pR.y,
                    slopesY[i] * length, slopesY[i + 1] * length);
                section.push({ x, y });
            }
            return section;
        });
    }


    function slopesAtHandles(values, lengths) {
        //How fast x or y (the input values) changes as the curve passes each
        //handle, per unit of length.  The input lengths are the distances
        //between the handles.

        //Slopes of the straight lines between the handles
        const straight = lengths.map((length, i) =>
            (values[i + 1] - values[i]) / length);
        const last = values.length - 1;

        //Between the ends, the slope of a parabola through the handle and its
        //two neighbors.  The closer neighbor counts more.
        const slopes = values.map((_, i) => {
            if (i === 0 || i === last)
                return 0;
            const lengthL = lengths[i - 1];
            const lengthR = lengths[i];
            return (straight[i - 1] * lengthR + straight[i] * lengthL) /
                (lengthL + lengthR);
        });
        //At the ends, the slope that makes the section a parabola
        slopes[0] = 2 * straight[0] - slopes[1];
        slopes[last] = 2 * straight[last - 1] - slopes[last - 1];

        //A cubic curve between two handles can't turn back if its slopes there
        //have the sign of the straight line's slope, and are at most three
        //times as steep (Fritsch and Carlson).
        return slopes.map((slope, i) => {
            const nearby = straight.slice(Math.max(i - 1, 0), i + 1);
            if (nearby.every(s => s > 0))
                return Math.min(Math.max(slope, 0), 3 * Math.min(...nearby));
            if (nearby.every(s => s < 0))
                return Math.max(Math.min(slope, 0), 3 * Math.max(...nearby));
            //The curve turns at this handle
            return 0;
        });
    }


    function cubicHermite(t, start, end, slopeStart, slopeEnd) {
        //Goes from start to end as t goes from 0 to 1, with these slopes there
        const t2 = t * t;
        const t3 = t2 * t;

        return (
            (2 * t3 - 3 * t2 + 1) * start +
            (t3 - 2 * t2 + t) * slopeStart +
            (3 * t2 - 2 * t3) * end +
            (t3 - t2) * slopeEnd
        );
    }


    function finalLineSegmentDataForSection(section, addFirstHandlePos,
        spacingApproximate) {
        //Calculate the final point data (evenly spaced line segments within
        //the input section) in array format [x, y].  This function ensures
        //there's only one y value for each x value.

        //Not enough points
        if (section.length < 2)
            return null;


        const ptFirst = section[0];
        const ptLast = section[section.length - 1];

        const points = [];


        // //\\ First point
        //Only add first handle position if needed
        if (addFirstHandlePos)
            points.push([ptFirst.x, ptFirst.y]);
        // \\// First point


        // //\\ Between points
        const xStart = ptFirst.x;
        const xEnd = ptLast.x;
        const xRange = xEnd - xStart;

        if (spacingApproximate > 0 && xRange > 0) {
            //Use spacingApproximate as a guideline to calculate the following
            const countSegments = Math.floor(xRange / spacingApproximate) + 1;
            const spacing = xRange / countSegments;

            //Index of last line used for interpolation.
            let indexLine = 0;

            //Add one point per segment between handles.
            const countSegmentsBtw = countSegments - 1;
            for (let i = 0; i < countSegmentsBtw; i++) {
                const x = xStart + spacing * (i + 1);
                const data = interpolateY(x, section, indexLine);
                if (!data) {
                    //In the very unlikely event a y value can't be calculated
                    //just skip the remaining points.
                    break;
                }

                indexLine = data.indexLine;
                points.push([x, data.y]);
            }
        }
        // \\// Between points


        // //\\ Last point
        //Always add last handle position
        points.push([ptLast.x, ptLast.y]);
        // \\// Last point

        return points;
    }


    function interpolateY(x, section, indexLine) {
        //Interpolate y value for curve in the input section.  For performance
        //start searching at the last checked line, this avoids searching lines
        //that have already been checked previously.

        //Loop through the line segments that approximate the curve and find
        //the one containing the x value.
        while (indexLine < section.length - 1) {
            const ptLeft = section[indexLine];
            const ptRight = section[indexLine + 1];

            const xRange = (ptRight.x - ptLeft.x);
            if (ptLeft.x <= x && x < ptRight.x && xRange > 0) {
                //Found so calculate and output y
                const slope = (ptRight.y - ptLeft.y) / xRange;
                const y = ptLeft.y + slope * (x - ptLeft.x);
                return { y, indexLine };
            } else {
                //Not found so move to next line segment
                indexLine++;
            }
        }

        //No more line segments to check
        return null;
    }
})();
