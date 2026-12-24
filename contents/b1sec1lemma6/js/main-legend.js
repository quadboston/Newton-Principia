(function () {
    var {
        rg, ssF,
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    // called once per page load
    function createsLegend() {
        const angleBAD = [
            'angleBAD',
            'angle BAD',
            () => -rg.AB.angleGrad.toFixed() + 'ᵒ',
        ];
        const rectilinearAngle = [
            'L',
            'rectilinear angle',
            () => {
                const radians = -(rg.curveRotationAngle.angle + rg.originalGapTangent.angle);
                return (radians * 180 / Math.PI).toFixed() + 'ᵒ';
            },
        ];
        ssF.createsLegendTable({
            logic_phase: 'claim',
            rows: [[angleBAD]],
        });
        ssF.createsLegendTable({
            logic_phase: 'proof',
            rows: [[angleBAD], [rectilinearAngle]],
        });
    }
})();
