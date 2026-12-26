(function () {
    var {
        rg, ssF, sconf, amode,
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    // called once per page load
    function createsLegend() {
        const AB = ['AB', 'AB', unlessAtLimit(length('AB'), () => 0)];
        const AD = ['AD', 'AD', unlessAtLimit(length('AD'), () => 0)];
        const arcACB = ['arc-AB', 'arc ACB', unlessAtLimit(arcLength('AB'), () => 0)];
        const AD_AB = ['givenData', 'AD : AB', ratio(length('AD'), length('AB'))];
        const arcACB_AB = ['givenData', 'arc ACB : AB', ratio(arcLength('AB'), length('AB'))];
        const spacer = ['spacer', ''];
        const empty = ['hidden', ''];

        const claim = [
            [AB],
            [AD],
            [arcACB],
            [spacer],
            [AD_AB],
            [arcACB_AB],
        ];

        const proof = [
            [AB, ['Ab', 'A𝑏', length('Ab')]],
            [AD, ['Ad', 'A𝑑', unlessAtLimit(length('Ad'), length('Ab'))]],
            [arcACB, ['arc-Ab', 'arc A𝑐𝑏', unlessAtLimit(arcLength('Ab'), length('Ab'))]],
            [spacer, spacer],
            [AD_AB, ['proofRatio', 'A𝑑 : A𝑏', ratio(length('Ad'), length('Ab'), 1)]],
            [arcACB_AB, ['proofRatio', 'arc A𝑐𝑏 : A𝑏', ratio(arcLength('Ab'), length('Ab'), 1)]],
        ];

        const corollary1 = [
            // "proofData" keeps BF from highlighting along with the line
            [['proofData', 'BF', length('BF')], empty],
            [arcACB, empty],
            [spacer, empty],
            [['givenData', 'BF : arc ACB', ratio(length('BF'), arcLength('AB'))], empty],
        ];

        const corollary2 = [
            [AD, empty],
            [['AE', 'AE', length('AE')], empty],
            [AB, empty],
            [arcACB, empty],
            [spacer, empty],
            [['proofData', 'AE : AD', ratio(length('AE'), length('AD'))], empty],
            [['givenData', 'AB : AD', ratio(length('AB'), length('AD'))], empty],
            [['givenData', 'arc ACB : AD', ratio(arcLength('AB'), length('AD'))], empty],
        ];

        const corollary3 = [
            [AB, empty],
            [AD, AD_AB],
            [arcACB, arcACB_AB],
            [['BF', 'BF', length('BF')], ['BF', 'BF : AB', ratio(length('BF'), length('AB'))]],
            [['AE', 'AE', length('AE')], ['AE', 'AE : AB', ratio(length('AE'), length('AB'))]],
            [['BG', 'BG', length('BG')], ['BG', 'BG : AB', ratio(length('BG'), length('AB'))]],
        ];

        ssF.createsLegendTable({ logic_phase: 'claim', rows: claim });
        ssF.createsLegendTable({ logic_phase: 'proof', rows: proof });
        createCorollaryTable({
            'cor-1': corollary1,
            'cor-2': corollary2,
            'cor-3': corollary3,
        });
    }

    // the corollaries share one table, which shows the rows of the chosen one
    function createCorollaryTable(rowsById) {
        const subessayOfRow = Object.entries(rowsById)
            .flatMap(([id, rows]) => rows.map(() => id));
        ssF.createsLegendTable({
            logic_phase: 'corollary',
            rows: Object.values(rowsById).flat(),
            isRowVisible: rowIx => subessayOfRow[rowIx] === amode.subessay,
        });
    }

    //---------------------------------------------------------
    // //\\ values of cells: functions which return numbers or html
    //---------------------------------------------------------
    function length(line) {
        return () => rg[line].abs;
    }

    function arcLength(chord) {
        return () => rg[chord].arcLen;
    }

    // calculations are inaccurate when AB is very small;
    // B counts as having reached A then
    function unlessAtLimit(value, valueAtLimit) {
        return () => rg.AB.abs.toFixed(3) <= sconf.NON_ZERO_A_PREVENTOR ?
            valueAtLimit() : value();
    }

    // divides the rounded values, so that the ratio agrees with the values shown
    function ratio(value1, value2, ratioAtLimit = "<span class='limit'>at limit</span>") {
        return unlessAtLimit(
            () => value1().toFixed(3) / value2().toFixed(3),
            () => ratioAtLimit
        );
    }
    //---------------------------------------------------------
    // \\// values of cells
    //---------------------------------------------------------
})();
