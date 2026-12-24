(function () {
    var {
        eachprop, rg, ssF, stdMod,
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });

    ////**********************************************************************************
    //// legendScript-format:
    ////
    //// 3D array encompassing all data to be displayed and regularly updated in each tab
    ////    tableData = [
    ////        [[cluster 1], [cluster 2], ...] //defines one whole row
    ////    ]
    ////
    ////    each cluster array has 3 elements: [class-attribute-of-td, caption, value]
    ////    - each element must be a string; eval() will be used to parse value as rg is not yet defined here
    ////
    ////    * class-attribute-of-td will be converted to class attribute of table's cell,
    ////    the "td-" will be prepend, <_> will be replaced with space
    ////    this string is also used in txt links to specify mouseover styling
    ////
    //// Caution: '_' is replaced with ' ' in caption,
    ////**********************************************************************************

    var lemma8Data =  {
        claim: [
            [['RAB', '△RAB', 'rg.RAB.area']],
            [['RACB', '△RACB', 'rg.RACB.area']],
            [['RAD', '△RAD', 'rg.RAD.area']],
            [['spacer', '', '']],
            [['RACB-RAB', '△RACB : △RAB', getRatio('rg.RACB_RAB.ratio')]],
            [['RAD-RAB', '△RAD : △RAB', getRatio('rg.RAD_RAB.ratio')]],
        ]
    };

    lemma8Data.proof = [
        [lemma8Data.claim[0][0], ['rAb', '△𝑟A𝑏', 'rg.rAb.area']],
        [lemma8Data.claim[1][0], ['rAcb', '△𝑟A𝑐𝑏', 'rg.rAcb.area']],
        [lemma8Data.claim[2][0], ['rAd', '△𝑟A𝑑', 'rg.rAd.area']],
        [lemma8Data.claim[3][0], ['spacer', '', '']],
        [lemma8Data.claim[4][0], ['rAcb-rAb', '△𝑟A𝑐𝑏 : △𝑟A𝑏', 'rg.RACB_RAB.ratio']],
        [lemma8Data.claim[5][0], ['rAd-rAb', '△𝑟A𝑑 : △𝑟A𝑏', 'rg.RAD_RAB.ratio']],
    ];

    lemma8Data.corollary = lemma8Data.proof;

    function getRatio(r) {
        return `
            rg.RAB.area < 0.001 ? "<span class='limit'>at limit<span>" : ${r};
        `;
    }

    // called once per page load
    function createsLegend() {
        eachprop(lemma8Data, (tableData, key) => {
            createTable(key, tableData); // key = "claim", "proof", etc
        });
    }

    function createTable(key, tableData) {
        var rows = tableData;
        var rowsCount = rows.length;
        var columnsCount = rows[0].length;

        // function defined in /src/base/lemma/media-model/legend-tables.js
        ssF.createsLegendTable({
            logic_phase: key,
            rowsCount,
            columnsCount,
            makesCellData,
            updatesCell,
        });

        // called once per columnsCount from /media-model/legend-tables.js
        function makesCellData({ rowIx, columnIx, }) {
            return ssF.makesCell({
                rowIx,
                columnIx,
                rows,
            })
        }

        // called whenever data changes (user moves point B)
        function updatesCell({ rowIx, columnIx, }) {
            return ssF.makesValue({
                rowIx,
                columnIx,
                rows,
            })
        }
    }
})();
