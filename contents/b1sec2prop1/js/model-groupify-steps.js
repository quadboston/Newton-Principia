(function () {
const { haz, rg, amode, } =
      window.b$l.apptree({ stdModExportList: {
          trajectoryShapes_2_groups__III,
} });
return;


///**********************************************
/// setsup show scenario,
/// called every time when media_upcreate()
/// is called in media-model.js::media_upcreate()
///
/// therefore, it is dynamic and sensetive to
/// haz( amode, 'userControl') === 'text'
///**********************************************
function trajectoryShapes_2_groups__III() {
    var pathRacks = rg.pathRacks.pathRacks;
    ///pathIx_2_groups: pathIx |-> fGroups = [ fgroup0, fgroup1, ... ].
    rg.pathIx_2_pathSubsteps = pathRacks.map((
        rack,
        pix //=total index ~ (motion-step, logical-interaction-substep)
    ) => {
        // in plain words:
        // fGroups[i] = motion = path-element[j],
        // it has "all the goodies" for specific logical-step,
        // it contains fragment-groups,
        //
        // fgroup === fragment group is a logical step
        //
        // fragments and fgroups are prebuilt based on solution for entire path
        // and then can be displayed depending on app-state,
        var fGroups = [];

        if (pix === 0) {
            ////logical group 0 = empty grop for reached point A
            fGroups.push([]);
        } else {
            ////logical groups for C and beyond:
            ////groups 0 and 1 are empty
            fGroups.push([]);
            fGroups.push([]);

            //------------------------------------
            // //\\ logical group 2 = force applied group
            //------------------------------------
            var fgroup = [];
            fGroups.push(fgroup);
            if (haz(amode, 'userControl') === 'text' ||
                pix === 1 // this is a sort of anomaly,
                          // needs a thought,
            ) {
                //:force appears
                fgroup.push(rg['force-' + (pix-1) + '-applied']);
                fgroup.push(rg['VVV'+(pix-1)]);
            }
            //------------------------------------
            // \\// logical group 2 = force applied group
            //------------------------------------

            //------------------------------------
            // //\\ logical group 3 = path finalized group
            //------------------------------------
            var fgroup = [];
            fGroups.push(fgroup);

            //:force still visible
            fgroup.push(rg['force-' + (pix-1) + '-applied']);
            fgroup.push(rg['VVV'+(pix-1)]);

            //The following previously checked "pix<pathRacks.length-1",
            //however pathRacks.length varies even when the desired result doesn't.
            //As the delta time slider is moved to the left pathRacks.length
            //increases, however when moved back to the right pathRacks.length
            //doesn't decrease.  This means that the following would sometimes
            //get added for an extra step.  rg.spatialSteps-1 always has the
            //correct value, and therefore a consistent result.
            if (pix < rg.spatialSteps - 1) {
                fgroup.push(rg['kepltr-' + pix]);
                fgroup.push(rg['pathSegment-' + (pix)]);
            }
            //------------------------------------
            // \\// logical group 3 = path finalized group
            //------------------------------------
        }
        return fGroups;
    });
}})()
