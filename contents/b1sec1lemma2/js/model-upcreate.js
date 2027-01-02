(function () {
    var { sn, fapp, } = window.b$l.apptree({ stdModExportList: {
        model_upcreate, },
    });

    var stdL2       = sn('stdL2', fapp);
    var dataregs    = sn('dataregs', stdL2);
    var numModel    = sn('numModel', stdL2);
    var study       = sn('study', stdL2);

    Object.assign(study,
    {
        calculates_monotIntervals8ref,
        isMonotonic,
        areBothFiguresMonotonic,
    });
    return;


    function model_upcreate() {
        //Calculate the following for both figures first, before calling the
        //function to match the ratio of areas.
        Object.values(dataregs).forEach(dr => {
            study.calculates_microPoints(dr);
            study.calculates_monotIntervals8ref(dr);
            numModel.addsNewBases_8_convertWidths(dr);
            study.calcsMonotIntervalArea(dr);
        });

        Object.values(dataregs).forEach(dr => {
            study.adjustRectWidthsToMatchAreaRatiosIfNeeded(dr);
            study.calculates_inscr8circums(dr);
            study.calculatesMajorantRect(dr);
        });

        //The following must be called after the above functions, because it
        //requires all figures to be updated first.
        study.calculateAndStoreTransformedFigureAreaRatios();
    }


    ///second point in changes contains first turning point
    ///if function is monotonic, then there is only
    ///"one turning point" - a last one
    function calculates_monotIntervals8ref(dr) {
        //part I: intervals
        let fP = dr.figureParams;

        let changes = [];
        let p = dr.curveMicroPts.points;
        let ix = 0;
        var minY = p[0][1];
        var maxY = p[0][1];
        let len = p.length;
        //1 where the curve descends, 0 where it rises, null where it's level
        const directions = p.slice(1).map(([, y], i) => {
            const drop = y - p[i][1];
            return Math.abs(drop) < 1e-6 ? null : drop > 0 ? 1 : 0;
        });
        let dir = directions.find(d => d !== null) ?? 1;
        changes.push({ ix, dir, pstart: p[ix], mp_start_ix: ix });
        var stashedChan = changes[0];
        for (ix = 1; ix < len; ix++) {
            let y = p[ix][1];
            minY = minY > y ? y : minY;
            maxY = maxY > y ? maxY : y;
            //a level part doesn't end an interval
            let newDir = directions[ix-1] ?? dir;
            if (newDir !== dir) {
                dir = newDir;
                let ch = {
                    ix: ix-1, //micropoints turning index
                    mp_start_ix: ix-1,
                    dir,
                    pstart: p[ix-1]
                };
                changes.push(ch);
                //updates previous interval
                stashedChan.pend = p[ix-1];
                stashedChan.mp_end_ix = ix-1;
                stashedChan.widthx = p[ix-1][0] - stashedChan.pstart[0];
                stashedChan.widthy = p[ix-1][1] - stashedChan.pstart[1];
                //It's important to update stashedChan here.  Previously it was
                //located above before this if statement, and didn't get
                //updated if it was the last time looping though this for loop.
                let stashedChanIx = changes.length-1;
                var stashedChan = changes[stashedChanIx];
            }
        }
        ix = p.length-1;
        stashedChan.pend = p[ix];
        stashedChan.mp_end_ix = ix;
        stashedChan.widthx = stashedChan.pend[0] - stashedChan.pstart[0];
        stashedChan.widthy = stashedChan.pend[1] - stashedChan.pstart[1];
        ///chooses only increasing (in svg context) intervals
        var gapXMax = 0;
        var gapX_ix = 0;
        for (let ch = 0; ch < changes.length; ch++) {
            let widthx = changes[ch].widthx;
            if (gapXMax < widthx) {
                ////well, bigger gap is found
                gapXMax = widthx;
                gapX_ix = ch;
            }
        }
        let chchosen = changes[gapX_ix];
        {
            let chon = chchosen;
            let chosenWidth = chon.widthx;
            let minY = chon.dir > 0 ? chon.pstart[1] : chon.pend[1];
            let maxY = chon.dir > 0 ? chon.pend[1] : chon.pstart[1];
            let complimentaryAreaBar = maxY*chosenWidth;
            let mixRange = chon.mp_end_ix - chon.mp_start_ix;
            let stepx = chosenWidth/mixRange;
            dr.yVariations = {
                gapXMax,
                gapX_ix,
                chchosen,
                chosenWidth,
                mixRange,
                stepx,
                changes, //turning points
                minY,
                maxY,
                complimentaryAreaBar, //area size
                mp_start_ix: chon.mp_start_ix,
                mp_end_ix: chon.mp_end_ix,
                x_start: chon.pstart[0],
                x_end: chon.pend[0],
            };
        }
        //part II: flag: fP.deltaOnLeft
        fP.deltaOnLeft = chchosen.dir > 0;

        //part III: flag and rects-bottom: dr.yVariations.yRef
        //awkward algo, we use this for inverted area:
        //it.ed. complementary area:
        dr.yVariations.yRef = dr.yVariations.maxY;
    }


    function isMonotonic(dr) {
        return dr?.yVariations?.changes?.length === 1;
    }


    function areBothFiguresMonotonic() {
        const drL = stdL2.dataregs.drL;
        const drR = stdL2.dataregs.drR;

        return (isMonotonic(drL) && isMonotonic(drR));
    }
})();
