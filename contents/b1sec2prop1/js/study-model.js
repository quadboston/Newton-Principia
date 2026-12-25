(function () {
    const { nspaste, mat,
            rg, ssF, stdMod,
    } = window.b$l.apptree({ stdModExportList: {
            init_model_parameters,
            model_upcreate,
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
        stdMod.protects_curTime_ranges();

        ssF.solvesTrajectoryMath__O();

        //apparently all of this is virtual
        stdMod.path2rgModelPlaceholders__I();
        stdMod.traj2decs__II();
        stdMod.trajectoryShapes_2_groups__III();
        {
            let v = rg.speeds.vect[0];
            var pos = mat.addV(v, rg.A.pos);
            nspaste(rg.v.pos, pos);
        }
    }
})();
