(function () {
    var {
        mat, sconf, rg, stdMod, sData,
    } = window.b$l.apptree({
        stdModExportList: {
            completesSlidersCreation,
            slider_a_pos2value,
            slider_a_value2pos,
        },
    });
    return;


    function completesSlidersCreation() {
        rg.a.acceptPos = slider_a_pos2value;
        rg.T.acceptPos = function (newPos) {
            var T = rg.T;
            var newValue = T.pos2Tpar(newPos)
            //protects drag from going outside the window
            if (newValue < -6.5 || newValue > 2.5) return;
            T.value = newValue;
            T.pos[0] = newPos[0];
            T.pos[1] = newPos[1];
            return true;
        }
        rg.D.acceptPos = function (newPos) {
            const pem = sData.polar_ell_model;
            const pix = closestPointIx(newPos, pem.points);
            const Dpos = pem.points[pix];
            const Tpos = mat.lineSegmentsCross(Dpos, rg.B.pos, rg.P.pos, rg.t.pos);
            const T = rg.T;
            T.pos[0] = Tpos[0];
            T.pos[1] = Tpos[1];
            T.value = T.pos2Tpar(Tpos);
            stdMod.model8media_upcreate();
        }
    }

    // Finds the point of the orbit closest to pos, checking about a thousand
    // of the points.
    function closestPointIx(pos, points) {
        const step = Math.max(1, Math.floor(points.length / 1000));
        let closestIx = null;
        let min2 = Infinity;
        for (let ix = step; ix < points.length; ix += step) {
            const dx = pos[0] - points[ix][0];
            const dy = pos[1] - points[ix][1];
            const distance2 = dx * dx + dy * dy;
            if (distance2 < min2) {
                min2 = distance2;
                closestIx = ix;
            }
        }
        return closestIx;
    }

    ///does newPos -> value -> pos (pos -> value in model)
    function slider_a_pos2value(newPos) {
        var scale = (rg.eEnd.pos[0] - rg.eStart.pos[0]);
        sData.eScale = scale / sconf.eMax;
        var modelPar = (newPos[0] - rg.eStart.pos[0]) / sData.eScale;
        if (modelPar < 0.0000000001 || modelPar > sconf.eMax) return false;

        // //\\ making pause at e=1
        {
            const START = 0.90
            const END = 0.99999;
            if (modelPar < 0.01) {
                modelPar = 0.00001;
            } else if (START <= modelPar && modelPar <= END) {
                const RANGE = END-START;
                let fraq = (END-modelPar)/RANGE;
                fraq *= fraq*fraq;
                fraq *= fraq*fraq;
                modelPar = END - fraq*RANGE;
            }
        }
        // \\// making pause at e=1

        sData.polar_ell_model.e = modelPar;
        slider_a_value2pos();
        stdMod.curveModel2branches();
        newPos[1] = rg.eStart.pos[1];
        return true;
    }
    function slider_a_value2pos() {
        rg.a.pos[0] = rg.eStart.pos[0] +
            sData.polar_ell_model.e * sData.eScale;
    }
})();
