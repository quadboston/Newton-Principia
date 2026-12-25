(function () {
    var {
        ssF, rg, topicColors_repo
    } = window.b$l.apptree({
        stdModExportList: {
            createsLegend,
        },
    });
    return;


    function createsLegend() {
        const given = caption => colored(topicColors_repo.given, caption);
        const proof = caption => colored(topicColors_repo.proof, caption);
        const BD_bd = `${given('BD')} : ${proof('bd')}`;
        const AB2_Ab2 = `${given('AB²')} : ${proof('Ab²')}`;
        const rows = [
            [['BD-bd', BD_bd, ratioOfBDs]],
            [['AB2-Ab2', AB2_Ab2, ratioOfSquares]],
            [['ratio', `(${BD_bd}) : (${AB2_Ab2})`, () => ratioOfBDs() / ratioOfSquares()]],
        ];
        ['claim', 'proof', 'corollary'].forEach(logic_phase => {
            ssF.createsLegendTable({ logic_phase, rows });
        });
    }

    function colored(color, text) {
        return `<span style="color:rgb(${color})">${text}</span>`;
    }

    function ratioOfBDs() {
        return rg.BD.abs / rg.bd.abs;
    }

    function ratioOfSquares() {
        return rg.AB.abs2 / rg.Ab.abs2;
    }
})();
