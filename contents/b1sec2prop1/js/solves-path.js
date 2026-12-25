(function () {
    const {
        mat, sconf, rg,
    } = window.b$l.apptree({ ssFExportList: {
            solvesPath,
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
    function solvesPath() {
        //:study-pars
        const pathPointsCount          = rg.pathPointsCount = Math.floor(sconf.timeRange
                              / rg.dtSlider.value);
        const S               = rg.S.pos;
        const path            = rg.path.pos;
        const pathPrime       = rg.pathPrime.pos;
        const impulses        = rg.impulses.vectors;
        const impulsesPrime   = rg.impulsesPrime.vectors;
        const freePath        = rg.freePath.pos;
        const speeds          = rg.speeds.vect;
        const speedsPrime     = rg.speedsPrime.vect;

        //:fixes lenghts to synch with new pathPointsCount
        path.length         = Math.min(path.length, pathPointsCount);
        impulses.length     = Math.min(impulses.length, pathPointsCount-1);
        impulsesPrime.length = Math.min(impulsesPrime.length, pathPointsCount-1);
        speeds.length       = Math.min(speeds.length, pathPointsCount-1);
        speedsPrime.length  = Math.min(speedsPrime.length, pathPointsCount-1);
        freePath.length     = Math.min(freePath.length, pathPointsCount-2);

        //***********************************************
        // //\\ calculates body's trajectory
        //      calcuates basic values, from which
        //      decorational values will be derived
        //      later;
        //      time here starts with 0 and
        //      has nothing to do with
        //      time rg.timeSlider.... set for lemma;
        //***********************************************
        {
            const timeStep = rg.dtSlider.value;
            //pointIx = path index, we start here from poinit B:
            for (let pointIx = 1; pointIx < pathPointsCount; pointIx++) {
                //====================================================
                // //\\ recalls current and former speed placeholders
                //====================================================
                //takes speed from previous step
                //===speed at A when pointIx = 1
                const speed = speeds[pointIx-1];
                const speedPrime = speedsPrime[pointIx-1];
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
                const stepPrime = [
                    speedPrime[0]*timeStep,
                    speedPrime[1]*timeStep,
                ];
                //path increment is added to path
                path[pointIx] = [
                    //for example: (path at A + step) === path at B
                    path[pointIx-1][0]+step[0],
                    path[pointIx-1][1]+step[1],
                ];
                ////recall pointIx = 0 maps to A, pointIx = 1 to B,
                pathPrime[pointIx] = [
                    pathPrime[pointIx-1][0]+stepPrime[0], //=== path at A + step === path at B
                    pathPrime[pointIx-1][1]+stepPrime[1],
                ];

                //freePath would be a "short segment"
                //of movement with using previous speed which
                //do not have contribution of a current force
                //(but have contributions of forces before current
                //force is applied)
                if (pointIx > 1) {
                    ////"path > B" === C, or, D, or ...
                    const formerSpeed = speeds[pointIx-2];
                    const formerPath = path[pointIx-1];
                    //this thing index shifted by two units:
                    freePath[pointIx-2] = [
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
                const x = path[pointIx][0];
                const y = path[pointIx][1];
                const rx = S[0] - x;
                const ry = S[1] - y;
                const r2 = rx*rx + ry*ry;
                const r = Math.sqrt(r2);
                const rux = rx/r;
                const ruy = ry/r;
                //calculate vector to center S

                //applies force law
                const { lawPower, lawConstant } = rg.forceLaws[pointIx < 6 ? pointIx-1 : 4];
                const forceByDistance = Math.exp(lawPower * Math.log(r));
                const forceAbs = lawConstant * forceByDistance;
                 //speed impuls of force over double-time-step
                const fx = forceAbs * rux
                    * timeStep*2;
                const fy = forceAbs * ruy
                    * timeStep*2;

                //impulses begin with point B and, naturally,
                //shifted in one unit from index of paht array
                impulses[pointIx-1] = [fx, fy];
                {
                    //now, makes force impulsesPrime[ pointIx-1 ]
                    //normal to original force
                    const orts = mat.unitAndNormal(impulses[pointIx-1]);
                    const df = -forceAbs *
                             rg.tangentialForce.fractionOfCentripetal;
                    const forcePrime = [df * orts.normal[0], df * orts.normal[1]];

                    //adds normal accelerating component to "legacy impulse"
                    impulsesPrime[pointIx-1] = [fx+forcePrime[0], fy+forcePrime[1]];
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
                speeds[pointIx] = [
                    speed[0]+fx,
                    speed[1]+fy,
                ];
                ///speeds with tangential acc. contribution
                ///recall, impulses and speeds have different indices meaning,
                ///base of impulse (, index = 0) is coincided with index 1 of speed
                speedsPrime[pointIx] = [
                    speedPrime[0]+impulsesPrime[pointIx-1][0],
                    speedPrime[1]+impulsesPrime[pointIx-1][1],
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
