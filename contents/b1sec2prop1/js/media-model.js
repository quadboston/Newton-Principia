(function () {
const { eachprop, haz,
        fconf, ssF, sDomF, rg,  amode, stdMod,
} = window.b$l.apptree({ stdModExportList: {
        media_upcreate___before_basic,
        media_upcreate___after_basic,
        subessayLaunch_definedInLemma_after_model_upcreate,
} });
var zorderFixed = false;
const lemmaP2coroll =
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

        //decStart = 5 corresponds to clicking “the second part of
        //the time” in the 2nd paragraph.
        const last = 5
        rg.c.decStart = last;
        rg.Bc.decStart = last;
        rg.SBc.decStart = last;
        //There was a bug where hovering the mouse over “cS”,
        //only made that line visible starting with “when the body
        //comes to B” rather
        //than “the second part of the time”.  Therefore decStart was
        //switched to the following from last+1 (6).
        rg.Sc.decStart = last;

        //decStart = 6 corresponds to clicking “when the body comes to B”
        //in the 2nd paragraph.
        rg.C.decStart = last+1;
        rg.V.decStart = last+1;
        rg.BC.decStart = last+1;
        rg.Cc.decStart = last+1;
    } else {
        const last = 7
        rg.c.decStart = last;
        rg.Bc.decStart = last;
        rg.SBc.decStart = last;
        rg.Sc.decStart = last;

        rg.C.decStart = last;
        rg.V.decStart = last;
        rg.BC.decStart = last;
        rg.Cc.decStart = last;
    }

    //-------------------------------------------------------
    // //\\ fixes logical step to 7 for corollary of P2
    //-------------------------------------------------------
    let CStart = rg.C.decStart;

    if (fconf.sappId === 'b1sec2prop2') {
        lemmaP2coroll.forEach(pn => {
            rg[pn].decStart = CStart;
            rg[pn].decEnd = CStart+3;
        });
    }
    if (
        amode.subessay === 'cor-1' ||
        amode.subessay === 'cor-6' ||
        amode.logic_phase !== 'corollary'
    ) {
        rg.V.decStart = 11111111;
        rg.V.decEnd   = 1111111;
    } else {
        rg.V.decStart = 2;
        rg.V.decEnd   = 1111111;
    }
    //-------------------------------------------------------
    // \\// fixes logical step to 7 for corollary of P2
    //-------------------------------------------------------
    stdMod.allPathRacks_2_unseenSVGs();
    stdMod.SAvV_model__2__svg(); //changes svg

    //***********************************************************
    //wraps remained tasks into d8d slider
    //if slider is already created ...
    rg.slider_sltime?.upates_timeSlider8unmasksSvg?.();
    rg.rgslid_dt?.updates_sliderGUI?.();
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
            putInFront(rg['VVV'+ix+'-kernel']); // force draggers
        });

        zorderFixed = true;
    }
}

///core functionality
function subessayLaunch_definedInLemma_after_model_upcreate() {
    //this happens between "init_model_parameters" and "media_upcreate"
    //var showBookDiagram = ( amode.logic_phase === 'claim' && amode.aspect !== 'model' ) ||
    //                      ( amode.logic_phase !== 'corollary' )
    sDomF.detected_user_interaction_effect(!!"showBookDiagram");
}
})();
