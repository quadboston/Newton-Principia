// Draws the shapes whose number depends on Δt:
//   triangle-0, triangle-1, ...            triangles SAB, SBC, ...
//   force-0-applied, force-1-applied, ...  arrows of the forces at B, C, ...
//   pathSegment-0, pathSegment-1, ...      parts AB, BC, ... of the path
// "force-0-applied" is also a topic, which the text uses.
(function () {
    const {
        ssF, sDomF, toreg, rg,
    } = window.b$l.apptree({
        stdModExportList: { drawsPath, putsPathInFront },
    });
    return;


    function drawsPath() {
        const { path, forceTips } = rg.solution;
        const stepsCount = path.length - 1;
        // later shapes are drawn on top of earlier ones
        for (let stepIx = 0; stepIx < stepsCount; stepIx++) drawsTriangle(stepIx, path);
        for (let stepIx = 0; stepIx < stepsCount; stepIx++) {
            drawsForce(stepIx, path[stepIx + 1], forceTips[stepIx]);
        }
        for (let stepIx = 0; stepIx < stepsCount; stepIx++) drawsPathSegment(stepIx, path);
        hidesShapesAfter(stepsCount);
    }


    //==============================================
    // //\\ when shapes show
    //==============================================
    // The first triangle always shows; others can be compared with it.
    // A later one shows from the last quarter of its time step.
    function isStepShown(stepIx) {
        return stepIx === 0 || stepIx < rg.stepsDone ||
            stepIx === rg.stepsDone && rg.quarter === 3;
    }

    // The force at the end of step stepIx acts during the next step.
    // It shows from the last quarter of that one, or, at B and after a click
    // on a link in the text, from the third quarter.
    function isForceShown(stepIx) {
        const nextStep = stepIx + 1;
        const firstQuarter = stepIx === 0 || rg.forcesShowEarlier ? 2 : 3;
        return nextStep < rg.stepsDone ||
            nextStep === rg.stepsDone && rg.quarter >= firstQuarter;
    }
    //==============================================
    // \\// when shapes show
    //==============================================


    //==============================================
    // //\\ shapes
    //==============================================
    function drawsTriangle(stepIx, path) {
        const name = 'triangle-' + stepIx;
        toreg(name)({
            vertices: [path[stepIx], path[stepIx + 1], rg.S.pos],
            undisplay: !isStepShown(stepIx),
        });
        // the first five have topics of their own, too
        const ownTopic = ['SAB', 'SBC', 'SCD', 'SDE', 'SEF'][stepIx];
        ssF.drawsTriangle(
            name,
            ownTopic ? 'tp-' + sDomF.toCssIdentifier(ownTopic) : '',
            stepIx % 2 ? 'kepler-triangle-even' : 'kepler-triangle-odd',
        );
    }

    function drawsForce(stepIx, base, tip) {
        const name = `force-${stepIx}-applied`;
        const undisplay = !isForceShown(stepIx);
        const color = sDomF.getFixedColor('forceColor');
        toreg(name)({
            undisplay, vectorTipIx: 1, tipFraction: 0.4, pcolor: color, tipFill: color,
        });
        ssF.drawsLine(name, [{ pos: base }, { pos: tip }], {
            cssClass: 'tostroke tp-' + name,
            tpclass: 'forceColor',
            'stroke-width': 3,
        });

        // the first five have a handle at the tip
        const handle = rg['forceTip-' + stepIx];
        if (handle) handle.undisplay = undisplay;
    }

    function drawsPathSegment(stepIx, path) {
        const name = 'pathSegment-' + stepIx;
        toreg(name)('undisplay', !isStepShown(stepIx));
        ssF.drawsLine(name, [{ pos: path[stepIx] }, { pos: path[stepIx + 1] }], {
            cssClass: 'tostroke',
            tpclass: 'bodyColor',
            'stroke-width': 4,
        });
    }

    // a path with a smaller Δt may have left more shapes
    function hidesShapesAfter(stepsCount) {
        for (let stepIx = stepsCount; rg['triangle-' + stepIx]; stepIx++) {
            const force = rg[`force-${stepIx}-applied`];
            [
                rg['triangle-' + stepIx].svgel$,
                rg['pathSegment-' + stepIx].svgel$,
                force.svgel$,
                force.vectorArrowSvg$,
            ].forEach(svgel$ => svgel$.addClass('undisplay'));
        }
    }

    function putsPathInFront() {
        rg.solution.forceTips.forEach((tip, stepIx) => {
            const { svgel } = rg[`force-${stepIx}-applied`];
            svgel.parentNode.appendChild(svgel);
        });
    }
    //==============================================
    // \\// shapes
    //==============================================
})();
