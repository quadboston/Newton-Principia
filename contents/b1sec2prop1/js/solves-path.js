(function () {
    const {
        mat, sconf, rg,
    } = window.b$l.apptree({ ssFExportList: {
            solvesTrajectoryMath__O,
        },
    });
    return;


    ///=================================================================
    ///
    /// Calculation of path has two distinct models. There are two paths
    /// and two paths calculations.
    ///    On path is with pure centripetal force.
    ///    Other path is for significant tangential force which
    ///    is labeled with postfix "prime".
    ///
    ///=================================================================
    function solvesTrajectoryMath__O() {
        //:study-pars
        const sSteps          = rg.spatialSteps = Math.floor(sconf.timeRange
                              / rg.rgslid_dt.val);
        const S               = rg.S.pos;
        const path            = rg.path.pos;
        const pathAracc       = rg.pathAracc.pos;
        const impulses        = rg.impulses.vectors;
        const impulsesAracc   = rg.impulsesAracc.vectors;
        const freePath        = rg.freePath.pos;
        const speeds          = rg.speeds.vect;
        const speedsAracc     = rg.speedsAracc.vect;

        //:fixes lenghts to synch with new sSteps
        path.length         = Math.min(path.length, sSteps);
        impulses.length     = Math.min(impulses.length, sSteps-1);
        impulsesAracc.length = Math.min(impulsesAracc.length, sSteps-1);
        speeds.length       = Math.min(speeds.length, sSteps-1);
        speedsAracc.length  = Math.min(speedsAracc.length, sSteps-1);
        freePath.length     = Math.min(freePath.length, sSteps-2);

        //***********************************************
        // //\\ calculates body's trajectory
        //      calcuates basic values, from which
        //      decorational values will be derived
        //      later;
        //      time here starts with 0 and
        //      has nothing to do with
        //      time rg.slider_sltime.... set for lemma;
        //***********************************************
        {
            const timeStep = rg.rgslid_dt.val;
            //pi = path index, we start here from poinit B:
            for (let pi = 1; pi < sSteps; pi++) {
                //====================================================
                // //\\ recalls current and former speed placeholders
                //====================================================
                //takes speed from previous step
                //===speed at A when pi = 1
                const speed = speeds[pi-1];
                const speedAracc = speedsAracc[pi-1];
                //====================================================
                // \\// recalls current and former speed placeholders
                //====================================================


                //====================================
                // //\\ speeds do change positions
                //====================================
                //speed contributes to the path increment
                const step = [
                    speed[0]*timeStep,
                    speed[1]*timeStep,
                ];
                const stepAracc = [
                    speedAracc[0]*timeStep,
                    speedAracc[1]*timeStep,
                ];
                //path increment is added to path
                path[pi] = [
                    //for example: (path at A + step) === path at B
                    path[pi-1][0]+step[0],
                    path[pi-1][1]+step[1],
                ];
                ////recall pi = 0 maps to A, pi = 1 to B,
                pathAracc[pi] = [
                    pathAracc[pi-1][0]+stepAracc[0], //=== path at A + step === path at B
                    pathAracc[pi-1][1]+stepAracc[1],
                ];

                //freePath would be a "short segment"
                //of movement with using previous speed which
                //do not have contribution of a current force
                //(but have contributions of forces before current
                //force is applied)
                if (pi > 1) {
                    ////"path > B" === C, or, D, or ...
                    const formerSpeed = speeds[pi-2];
                    const formerPath = path[pi-1];
                    //this thing index shifted by two units:
                    freePath[pi-2] = [
                        formerPath[0]+formerSpeed[0]*timeStep,
                        formerPath[1]+formerSpeed[1]*timeStep,
                    ];
                }
                //====================================
                // \\// speeds do change positions
                //====================================


                //====================================
                // //\\ calculates forces
                //====================================
                //calculates vectors to center S
                const x = path[pi][0];
                const y = path[pi][1];
                const rx = S[0] - x;
                const ry = S[1] - y;
                const r2 = rx*rx + ry*ry;
                const r = Math.sqrt(r2);
                const rux = rx/r;
                const ruy = ry/r;
                //calculate vector to center S

                //applies force law
                const { lawPower, lawConstant } = rg.force.inarray[pi < 6 ? pi-1 : 4];
                const forceByDistance = Math.exp(lawPower * Math.log(r));
                const forceAbs = lawConstant * forceByDistance;
                 //speed impuls of force over double-time-step
                const fx = forceAbs * rux
                    * timeStep*2;
                const fy = forceAbs * ruy
                    * timeStep*2;

                //impulses begin with point B and, naturally,
                //shifted in one unit from index of paht array
                impulses[pi-1] = [fx, fy];
                {
                    //now, makes force impulsesAracc[ pi-1 ]
                    //normal to original force
                    const orts = mat.unitAndNormal(impulses[pi-1]);
                    const df = -forceAbs *
                             rg.forceAracc.tangentialForcePerCentripetal_fraction;
                    const fAracc = [df * orts.normal[0], df * orts.normal[1]];

                    //adds normal accelerating component to "legacy impulse"
                    impulsesAracc[pi-1] = [fx+fAracc[0], fy+fAracc[1]];
                }
                //====================================
                // \\// calculates forces
                //====================================


                //====================================
                // //\\ forces do change velocities
                //====================================
                //force gives impulse to speed
                //speed at index Ix is a speed with which
                //body begins to travel in path point paths[Ix],
                //for example speeds[1] = speed of departue from point B
                speeds[pi] = [
                    speed[0]+fx,
                    speed[1]+fy,
                ];
                ///speeds with tangential acc. contribution
                ///recall, impulses and speeds have different indices meaning,
                ///base of impulse (, index = 0) is coincided with index 1 of speed
                speedsAracc[pi] = [
                    speedAracc[0]+impulsesAracc[pi-1][0],
                    speedAracc[1]+impulsesAracc[pi-1][1],
                ];
                //====================================
                // \\// forces do change velocities
                //====================================
            }
        }
        //***********************************************
        // \\// calculates body's trajectory
        //***********************************************
    }
})();
