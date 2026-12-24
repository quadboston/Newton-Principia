(function () {
    var { nspaste, mat, rg }
        = window.b$l.apptree({ stdModExportList: { customizePoints, }, });
    return;


    function customizePoints(rg, op, uTangential) {
        //G is on line PC, at a set distance from P
        const directionPC = mat.p1_to_p2(rg.P.pos, rg.C.pos).unitVec;
        nspaste(rg.G.pos,
            mat.linearCombination(rg.P.pos, 0.4 * op.latus, directionPC));
        nspaste(rg.M.pos, mat.linesCross(
                uTangential,
                rg.P.pos,
                [1, 0],
                rg.O.pos,
            )
        );
        nspaste(rg.N.pos, mat.dropPerpendicular(rg.O.pos, rg.M.pos, rg.P.pos));
    }
})();
