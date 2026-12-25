(function () {
    const { $$, sn, haz, has, eachprop,
            rg, amode, stdMod, } =
        window.b$l.apptree({ stdModExportList: {
            groupsPathShapes,
            showsCurrentShapes,
        } });
    const decor = sn('decor', stdMod);
    return;


    ///**********************************************
    /// setsup show scenario,
    /// called every time when media_upcreate()
    /// is called in media-model.js::media_upcreate()
    ///
    /// therefore, it is dynamic and sensetive to
    /// haz( amode, 'userControl') === 'text'
    ///**********************************************
    function groupsPathShapes() {
        const pathPoints = rg.pathPoints.pathPoints;
        ///pathIx_2_groups: pathIx |-> fGroups = [ fgroup0, fgroup1, ... ].
        rg.pathShapeGroups = pathPoints.map((
            rack,
            pointIx //=total index ~ (motion-step, logical-interaction-substep)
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
            const fGroups = [];

            if (pointIx === 0) {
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
                const forceGroup = [];
                fGroups.push(forceGroup);
                if (haz(amode, 'userControl') === 'text' ||
                    pointIx === 1 // this is a sort of anomaly,
                              // needs a thought,
                ) {
                    //:force appears
                    forceGroup.push(rg['force-' + (pointIx-1) + '-applied']);
                    forceGroup.push(rg['forceTip-'+(pointIx-1)]);
                }
                //------------------------------------
                // \\// logical group 2 = force applied group
                //------------------------------------

                //------------------------------------
                // //\\ logical group 3 = path finalized group
                //------------------------------------
                const pathGroup = [];
                fGroups.push(pathGroup);

                //:force still visible
                pathGroup.push(rg['force-' + (pointIx-1) + '-applied']);
                pathGroup.push(rg['forceTip-'+(pointIx-1)]);

                //The following previously checked "pointIx<pathPoints.length-1",
                //however pathPoints.length varies even when the desired result doesn't.
                //As the delta time slider is moved to the left pathPoints.length
                //increases, however when moved back to the right pathPoints.length
                //doesn't decrease.  This means that the following would sometimes
                //get added for an extra step.  rg.pathPointsCount-1 always has the
                //correct value, and therefore a consistent result.
                if (pointIx < rg.pathPointsCount - 1) {
                    pathGroup.push(rg['triangle-' + pointIx]);
                    pathGroup.push(rg['pathSegment-' + (pointIx)]);
                }
                //------------------------------------
                // \\// logical group 3 = path finalized group
                //------------------------------------
            }
            return fGroups;
        });
    }

    ///**********************************************************************
    ///      makes final paint of evolution at the end of
    ///      media-model.js::media_upcreate() or
    ///      inside the slider,
    ///      as of Aug11,2021 does not run alone, but attached to
    ///      slider maintenance,
    ///      apparently, this function uses outdated engine design because of
    ///      it does not use: points.js::drawsPoints()
    ///**********************************************************************
    function showsCurrentShapes() {
        //===================================================
        // //\\ localizes variables
        //===================================================
        const pathShapeGroups = rg.pathShapeGroups;
        //----------------------------------------
        // //\\ time offsets
        //----------------------------------------
        const quartersDone     = rg.quartersDone;
        const quarter   = rg.quarter;
        const stepsDone      = rg.stepsDone;
        //----------------------------------------
        // \\// time offsets
        // \\// localizes variables
        //===================================================

        hidesAllShapes();

        //--------------------------------------
        // //\\ picture drawing began
        //--------------------------------------
        // always shows first Kepler's triangle to show
        // all other Kepler's triangles are equal to it
        $$.wrap(rg['triangle-' + 0].svgel).removeClass('undisplay');
        //Also show the path segment.
        $$.wrap(rg['pathSegment-' + 0].svgel).removeClass('undisplay');
        //--------------------------------------
        // \\// picture drawing began
        //--------------------------------------

        //----------------------------------------------
        // //\\ Show the following group decorations
        //      (eg. purple triangles, forces etc.).
        //----------------------------------------------
        //See "model-groupify-steps.js" function "groupsPathShapes"
        //where the groups are setup for more details.

        //Each step has decorations that should be shown.  Each step corresponds
        //to a group, and each group has sub-groups which
        //correspond to substeps.  Therefore any group before the current step
        //("stepsDone") should show its final sub-group, the
        //current step should show its sub-group corresponding to the current
        //substep ("quarter"), and any remaining groups
        //shouldn't be shown.

        //Don't go beyond the current step, the number of triangles that
        //should be shown, or the length of the array.
        const indexMax = Math.min(stepsDone, rg.pathPointsCount - 1,
                             pathShapeGroups.length - 1);
        //Start with the second group (see the "picture drawing began"
        //section above for the first one).
        for (let index = 1; index <= indexMax; index++) {
            const fgroups = pathShapeGroups[index];
            const indexFGroupsMax = fgroups.length-1;
            const indexSubstep = Math.min((index < stepsDone ?
                    indexFGroupsMax : quarter), indexFGroupsMax);
            if (indexSubstep > -1) {
                fgroups[indexSubstep].forEach((shape) => {
                    shape?.svgel && $$.wrap(shape.svgel).removeClass('undisplay');
                    shape?.vectorArrowSvg$?.removeClass('undisplay');
                    shape && (shape.undisplay = false);
                });
            }
        }
        //----------------------------------------------
        // \\// Show the following group decorations
        //----------------------------------------------

        ///=====================================================
        ///visualizes decs
        ///=====================================================
        eachprop(decor, dec => {
            const showsFrom = dec.showsFrom;
            const showsUntil   = dec.showsUntil;
            if (showsFrom === -2 ||
                (showsFrom <= quartersDone &&
                    (showsUntil === -2 || quartersDone <= showsUntil)
                )
            ) {
                dec.undisplay = false;
            }
            if (!dec.isPoint) {
                const arrow$ = haz(dec, 'vectorArrowSvg$');
                if (arrow$) {
                    const act = haz(dec, 'undisplay');
                    arrow$.toggleClass('undisplay', act);
                }
                if (has(dec, 'svgel$')) { //todo patch
                    dec.svgel$.toggleClass('undisplay', haz(dec, 'undisplay'));
                }
            }
        });
    }

    //*****************************************************************
    // hides all shapes: clears fragments and decs:
    // adds "undisplay" flags to all interaction-groups for all pathIx
    // and to decoration-shapes
    //*****************************************************************
    function hidesAllShapes() {
        eachprop(stdMod.decor, dec => {
            dec.undisplay = true;
        });
        rg.pathShapeGroups.forEach(fragment => {
            fragment.forEach(fgroup => {
                fgroup.forEach(shape => {
                    shape?.svgel && $$.wrap(shape.svgel).addClass('undisplay');
                    const tipArrow$ = haz(shape, 'vectorArrowSvg$');
                    tipArrow$ && tipArrow$.addClass('undisplay');
                });
            });
        });
        //Hide all purple triangles.
        //As the delta time slider is moved to left more purple
        //triangles are added to the model area.  However when its moved back
        //to the right they are never removed.  Therefore it's important to
        //hide all of them here (then only show the correct ones in
        //"unmasks-visible-path-svg.js").
        rg?.pathPoints?.pathPoints?.forEach((prack, index) => {
            const shape = rg['triangle-' + (index)];
            shape && $$.wrap(shape.svgel).addClass('undisplay');
        });
    }
})();
