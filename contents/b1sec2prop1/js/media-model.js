(function () {
const { eachprop, haz,
        fconf, ssF, sDomF, rg,  amode, stdMod,
} = window.b$l.apptree({ stdModExportList: {
        media_upcreate___before_basic,
        media_upcreate___after_basic,
        subessayLaunch_definedInLemma_after_model_upcreate,
} });
let zorderFixed = false;
const prop2CorollaryShapes =
    ('Cprime Vprime CCprime SCprime BCprime ' +
     'CPprime VVprime BVprime SBCprime cCprime').split(' ');
return;


function media_upcreate___before_basic() {
    //reestablishes detecton to hide/unhide image for case the state
    //rg.detected_user_interaction_effect_DONE came from subessay launch
    sDomF.detected_user_interaction_effect(
        !rg.detected_user_interaction_effect_DONE);

    if (haz(amode, 'logic_phase') === 'proof' &&
        fconf.sappId === "b1sec2prop1"
    ) {
        //Adjust when the following decorations start
        //becoming visible for the P1 proof tab.

        //There was a bug where even though the step’s value was
        //the same, decoration visibility was different depending
        //on whether the
        //user clicked text in the text area vs the time slider.
        //Therefore they are now both set with the exact same code below.

        //showsFrom = 5 corresponds to clicking “the second part of
        //the time” in the 2nd paragraph.
        const last = 5
        rg.c.showsFrom = last;
        rg.Bc.showsFrom = last;
        rg.SBc.showsFrom = last;
        //There was a bug where hovering the mouse over “cS”,
        //only made that line visible starting with “when the body
        //comes to B” rather
        //than “the second part of the time”.  Therefore showsFrom was
        //switched to the following from last+1 (6).
        rg.Sc.showsFrom = last;

        //showsFrom = 6 corresponds to clicking “when the body comes to B”
        //in the 2nd paragraph.
        rg.C.showsFrom = last+1;
        rg.V.showsFrom = last+1;
        rg.BC.showsFrom = last+1;
        rg.Cc.showsFrom = last+1;
    } else {
        const last = 7
        rg.c.showsFrom = last;
        rg.Bc.showsFrom = last;
        rg.SBc.showsFrom = last;
        rg.Sc.showsFrom = last;

        rg.C.showsFrom = last;
        rg.V.showsFrom = last;
        rg.BC.showsFrom = last;
        rg.Cc.showsFrom = last;
    }

    //-------------------------------------------------------
    // //\\ fixes logical step to 7 for corollary of P2
    //-------------------------------------------------------
    const CStart = rg.C.showsFrom;

    if (fconf.sappId === 'b1sec2prop2') {
        prop2CorollaryShapes.forEach(pn => {
            rg[pn].showsFrom = CStart;
            rg[pn].showsUntil = CStart+3;
        });
    }
    if (
        amode.subessay === 'cor-1' ||
        amode.subessay === 'cor-6' ||
        amode.logic_phase !== 'corollary'
    ) {
        rg.V.showsFrom = 11111111;
        rg.V.showsUntil   = 1111111;
    } else {
        rg.V.showsFrom = 2;
        rg.V.showsUntil   = 1111111;
    }
    //-------------------------------------------------------
    // \\// fixes logical step to 7 for corollary of P2
    //-------------------------------------------------------
    stdMod.drawsPathShapes();
    stdMod.drawsSAndV(); //changes svg

    //***********************************************************
    //wraps remained tasks into d8d slider
    //if slider is already created ...
    rg.timeSlider?.updatesTimeSlider?.();
    rg.dtSlider?.updatesDtSlider?.();
    //***********************************************************

    rg['main-legend'].tb.corollary.style.display =
       (amode.logic_phase === 'corollary' && amode.subessay === 'cor-1') ?
       'table' : 'none';
    ssF.mediaModelInitialized = true;
}

function putInFront(...items) {
    for (const item of items) {
        const svg = item.svgel;
        const parent = svg.parentNode;
        svg.remove();
        parent.appendChild(svg);
    }
}

function putInBack(...items) {
    for (const item of items) {
        const svg = item.svgel;
        const parent = svg.parentNode;
        svg.remove();
        parent.insertBefore(svg, parent.firstChild);
    }
}

function media_upcreate___after_basic() {
    ///todm this fixes refreshment of green free Kepler triangles
    ///when media scales,
    eachprop(stdMod.decor, dec => {
        if (!dec.isPoint && dec.pivotNames.length !== 2) {
            ssF.updatesPolygon(dec);
        }
    });

    ///this is a way around canonical config:
    ///placing svg shapes on top of configured z order,
    if (!zorderFixed) {
        putInFront(rg['S']);
        putInBack(rg['Bc']);

        ///path
        const path = rg.path.pos;
        path.forEach((pt, pix) => {
            if (!pix) return;
            putInFront(rg['force-' + (pix - 1) + '-applied']);
        });

        ///put handler kernels over vector tips
        ['B', 'C', 'D', 'E', 'F'].forEach((pname, ix) => {
            putInFront(rg[pname]); // force vector bases
            putInFront(rg['forceTip-'+ix+'-kernel']); // force draggers
        });

        zorderFixed = true;
    }
}

///core functionality
function subessayLaunch_definedInLemma_after_model_upcreate() {
    //this happens between "init_model_parameters" and "media_upcreate"
    sDomF.detected_user_interaction_effect(!!"showBookDiagram");
}
})();
