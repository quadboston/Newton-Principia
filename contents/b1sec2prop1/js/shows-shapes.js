// Shows and hides the points, lines and polygons of points-and-lines.js as
// the time passes.
//
// Each time step Δt is divided into four quarters, in which the parts of the
// proof appear one by one. rg.quartersDone counts the quarters since A:
//
//   quartersDone  0 1 2 3   4 5 6 7   8 9 10 11  ...
//   time step     A to B    B to C    C to D
//
// A shape shows from quarter showsFrom until quarter showsUntil. It also has
// to have the class of the current tab, see points-and-lines.js.
// To find out when a shape shows, look for its name in points-and-lines.js,
// in captured-states.js and here.
(function () {
    const {
        sn, eachprop, fconf, amode, rg, stdMod,
    } = window.b$l.apptree({ stdModExportList: { showsShapes } });
    const decor = sn('decor', stdMod);
    return;


    function showsShapes() {
        setsRangesOfTab();
        eachprop(decor, shape => {
            shape.undisplay = rg.quartersDone < shape.showsFrom ||
                rg.quartersDone > shape.showsUntil;
        });
    }

    // some shapes show at different times in different tabs
    function setsRangesOfTab() {
        const { logic_phase, subessay } = amode;

        // The proof of Proposition 1 shows step B to C in detail: first the
        // way without the force, in "the second part of the time", then the
        // force, "when the body comes to B".
        const isDetailed = logic_phase === 'proof' && fconf.sappId === 'b1sec2prop1';
        ['c', 'Bc', 'Sc', 'SBc'].forEach(name => {
            decor[name].showsFrom = isDetailed ? 5 : 7;
        });
        ['C', 'BC', 'Cc'].forEach(name => {
            decor[name].showsFrom = isDetailed ? 6 : 7;
        });

        const hasV = logic_phase === 'corollary' &&
            subessay !== 'cor-1' && subessay !== 'cor-6';
        decor.V.showsFrom = hasV ? 2 : Infinity;
    }
})();
