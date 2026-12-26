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
        const RAB = ['RAB', '△RAB', () => rg.RAB.area];
        const RACB = ['RACB', '△RACB', () => rg.RACB.area];
        const RAD = ['RAD', '△RAD', () => rg.RAD.area];
        const spacer = ['spacer', ''];
        const RACB_RAB = ['RACB-RAB', '△RACB : △RAB', unlessAtLimit(() => rg.RACB_RAB.ratio)];
        const RAD_RAB = ['RAD-RAB', '△RAD : △RAB', unlessAtLimit(() => rg.RAD_RAB.ratio)];

        const claim = [
            [RAB],
            [RACB],
            [RAD],
            [spacer],
            [RACB_RAB],
            [RAD_RAB],
        ];
        const proof = [
            [RAB, ['rAb', '△𝑟A𝑏', () => rg.rAb.area]],
            [RACB, ['rAcb', '△𝑟A𝑐𝑏', () => rg.rAcb.area]],
            [RAD, ['rAd', '△𝑟A𝑑', () => rg.rAd.area]],
            [spacer, spacer],
            [RACB_RAB, ['rAcb-rAb', '△𝑟A𝑐𝑏 : △𝑟A𝑏', () => rg.RACB_RAB.ratio]],
            [RAD_RAB, ['rAd-rAb', '△𝑟A𝑑 : △𝑟A𝑏', () => rg.RAD_RAB.ratio]],
        ];
        ssF.createsLegendTable({ logic_phase: 'claim', rows: claim });
        ssF.createsLegendTable({ logic_phase: 'proof', rows: proof });
        ssF.createsLegendTable({ logic_phase: 'corollary', rows: proof });
    }

    function unlessAtLimit(ratio) {
        return () => rg.RAB.area < 0.001 ?
            "<span class='limit'>at limit</span>" : ratio();
    }
})();
