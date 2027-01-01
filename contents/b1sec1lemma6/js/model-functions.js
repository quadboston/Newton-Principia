(function () {
    var {
        mat, sconf, ssD, toreg, rg,
    } = window.b$l.apptree({
        stdModExportList: {
            createModelFunctions,
            findRForB,
            updateArcLengths,
        },
    });
    return;


    //=================================================
    // //\\ configures curve
    //=================================================
    function createModelFunctions() {
        //sets angle as it is in original picture in lemma
        toreg('curveRotationAngle')('angle', 0);
        rg.curveRotationAngle.sin = Math.sin(rg.curveRotationAngle.angle);
        rg.curveRotationAngle.cos = Math.cos(rg.curveRotationAngle.angle);

        //:principal variable params:
        //sconf.givenCurve_pivots_inModel are negative in this model:
        rg.curve = mat.newtonPolynomial(sconf.givenCurve_pivots_inModel);
        const originalFun = rg.curve.valueAt;

        // The curve to the right of A. Per team agreement, it stays in the position
        // of the lemma's claim: the "ad absurdum" position of the proof isn't shown.
        ssD.curveFun = x => {
            const { sin, cos } = ssD["L-equal-d curveRotationAngle"];
            const y = originalFun(x);
            return [cos * x - sin * y, sin * x + cos * y];
        };

        // the curve to the left of A: a mirror image of the right one
        ssD.leftCurveFun = x => {
            const sin = Math.sin(-rg.originalGapTangent.angle);
            const cos = Math.cos(rg.originalGapTangent.angle);
            const y = originalFun(x);
            return [-(cos * x - sin * y), sin * x + cos * y];
        };
        ssD.getUnrotatedParameterX = getUnrotatedParameterX;
    }

    /**
     * Convert a rotated X coordinate back to the curve's unrotated parameter X
     * Used to prevent point B from jumping on drag start
     *
     * Params:
     * - rotatedX: accepted new x pos relative to mouse position
     * - estimateX: current rg.B.unrotatedParameterX value
     */
    function getUnrotatedParameterX(rotatedX, estimateX) {
        var cfun = ssD.curveFun;
        var minX = sconf.NON_ZERO_A_PREVENTOR;
        var maxX = rg.curveEnd.pos[0];
        var targetX = rotatedX;

        if (targetX <= minX) {
            return minX;
        }
        if (targetX >= cfun(maxX)[0]) {
            return maxX;
        }

        var left = Math.max(minX, estimateX - 0.2);
        var right = Math.min(maxX, estimateX + 0.2);
        var leftVal = cfun(left)[0] - targetX;
        var rightVal = cfun(right)[0] - targetX;
        if (leftVal * rightVal > 0) {
            left = minX;
            right = maxX;
            leftVal = cfun(left)[0] - targetX;
            rightVal = cfun(right)[0] - targetX;
        }
        if (leftVal * rightVal > 0) {
            var cos = (rg.curveRotationAngle && rg.curveRotationAngle.cos) || 1;
            return Math.max(minX, Math.min(maxX, targetX / cos));
        }
        for (var ix = 0; ix < 30; ix++) {
            var mid = 0.5 * (left + right);
            var midVal = cfun(mid)[0] - targetX;
            if (Math.abs(midVal) < 1e-7) {
                return mid;
            }
            if (leftVal * midVal <= 0) {
                right = mid;
                rightVal = midVal;
            } else {
                left = mid;
                leftVal = midVal;
            }
        }
        return 0.5 * (left + right);
    }
    //=================================================
    // \\// configures curve
    //=================================================

    // Where R goes in Lemmas 7 and 8 when B is dragged: the line RBD keeps the
    // direction it had when the drag started, RB_slope, and R stays on the line AR.
    function findRForB(RB_slope) {
        const posB = ssD.curveFun(rg.B.unrotatedParameterX);
        return mat.linesCross(RB_slope, posB, rg.R.pos, rg.A.pos);
    }

    // Finds the lengths of the arcs AB and Ab of Lemmas 7 and 8 from the lengths
    // of their chords.
    function updateArcLengths() {
        rg.AB.arcLen = mat.integral.curveLength({
            fun: ssD.curveFun,
            curveStartParam: rg.A.pos[0],
            curveEndParam: rg.B.pos[0],
            calculationAccuracy: 1e-4*rg.AB.abs,
        });

        if (rg.AB.abs > 0) {
            rg.Ab.arcLen = rg.AB.arcLen * rg.Ab.abs / rg.AB.abs;
        }
    }
})();
