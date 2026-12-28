(function () {
    const {
        ssF, mat, rg,
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    function createsLegend() {
        ssF.createsLegendTable({
            logic_phase: 'proof',
            rows: [
                [
                    ['eta', 'angle BCM', () => degrees(rg.angleBCM)],
                ],
                [
                    ['angle-alpha', 'angle ACB', () => degrees(rg.alpha.value)],
                    ['angle-beta', 'angle ABC', () => degrees(rg.beta.value)],
                ],
            ],
        });
    }

    function degrees(radians) {
        return mat.radToDeg(radians).toFixed(1) + '<sup>ᵒ</sup>';
    }
})();
