(function () {
    const { nspaste, mat,
            fconf, sconf, rg, ssF, stdMod,
    } = window.b$l.apptree({ stdModExportList: {
            init_model_parameters,
            model_upcreate,
            doesPosition_PTandTheirLine,
            protects_curTime_ranges,
        },
    });
    return;


    function init_model_parameters() {
        stdMod.sconf_2_shapes();
        stdMod.shapeSconf_2_svg();
        rg.displayTime = { value: '' };
        stdMod.creates_sliderDomModel__4__time();
        stdMod.creates_delta_time_slider();
    }

    function model_upcreate() {
        //for case if captured click does not have curtime set
        protects_curTime_ranges();

        ssF.solvesTrajectoryMath__O();

        //apparently all of this is virtual
        stdMod.path2rgModelPlaceholders__I();
        traj2decs__II();
        stdMod.trajectoryShapes_2_groups__III();
        {
            const v = rg.speeds.vect[0];
            const pos = mat.addV(v, rg.A.pos);
            nspaste(rg.v.pos, pos);
        }
    }

    ///at current ver, runs at every model_upcreate
    function traj2decs__II() {
        const path            = rg.path.pos;
        const freePath        = rg.freePath.pos;

        //-----------------------------------------------------
        // //\\ allocates positions for c,d,e,f
        //-----------------------------------------------------
        //      for c,d,e,f - "free" points
        nspaste(rg.c.pos, freePath[0]);
        nspaste(rg.d.pos, freePath[1]);
        nspaste(rg.e.pos, freePath[2]);
        nspaste(rg.f.pos, freePath[3]);
        //-----------------------------------------------------
        // \\// allocates positions for c,d,e,f
        //-----------------------------------------------------

        //-----------------------------------------------------
        // //\\ recalculates BCDEF points pos
        //-----------------------------------------------------
        ['B', 'C', 'D', 'E', 'F'].forEach((kname, ix) => {
            nspaste(rg[kname].pos, path[ix + 1]);
            nspaste(rg['VVV'+ix].pos, rg['force-' + ix].pivots[1].pos);
        });
        //-------------------------------------------------
        // \\// recalculates BCDEF points pos
        //-------------------------------------------------

        //-------------------------------------------------
        // //\\ recalculates sagittaes pos
        //-------------------------------------------------
        (function () {
            nspaste(rg.U.pos, [
                (rg.B.pos[0] + rg.V.pos[0])*0.5,
                (rg.B.pos[1] + rg.V.pos[1])*0.5,
            ]);
            nspaste(rg.W.pos, [
                (rg.E.pos[0] + rg.Z.pos[0])*0.5,
                (rg.E.pos[1] + rg.Z.pos[1])*0.5,
            ]);
        })();
        //-------------------------------------------------
        // \\// recalculates sagittaes pos
        //-------------------------------------------------

        if (fconf.sappId === 'b1sec2prop2') {
            //top of the accelerated kepler-triangle
            nspaste(rg.Cprime.pos, rg.pathAracc.pos[2]);
            //=== normal-to-radii-displacement - added to position "V"
            rg.Vprime.pos[0] =
                    rg.Cprime.pos[0]-rg.C.pos[0]+ //normal displaysment
                    rg.V.pos[0];                  //position "V"
            rg.Vprime.pos[1] = rg.Cprime.pos[1]-rg.C.pos[1]+rg.V.pos[1];
        }
    }

    ///returns protected time
    function protects_curTime_ranges(ctime) {
        const sl = rg.slider_sltime;
        ctime = (ctime || ctime === 0) ? ctime : sl.curtime;
        ctime = Math.min(ctime, sconf.timeRange * 0.999999);
        sl.curtime = ctime = Math.max(
            ctime,
            sconf.unitlessMinTime * rg.rgslid_dt.val
        );
        return ctime;
    }

    ///points P and T do depend on time, so cannot be updated
    ///in tr2decs subroutine
    function doesPosition_PTandTheirLine() {
        let st      = rg.stepIx.value;
        const path    = rg.path.pos;
        //Constrain the step value as follows.  Previously
        //"if( st >= path.length -1 ) return;" was run however this caused an issue.
        //The positions for the “perpendicular” and “rectilinear tangent” lines
        //in P1 “Corollary 1”, didn't get updated when the time
        //slider was at its maximum and the delta time slider was dragged to the left.
        st = Math.min(st, path.length -1);

        const pos0    = path[st-1];
        const pos1    = path[st];
        nspaste(rg.P.pos, mat.dropPerpendicular(rg.S.pos, pos0, pos1));
        nspaste(rg.T.pos, pos0);
        //rg.P.p is unit vector interface
        rg.P.p = mat.p1_to_p2(rg.S.pos, rg.P.pos);
    }
})();
