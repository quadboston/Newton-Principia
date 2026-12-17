(function () {
    var { sn, nspaste, rg, stdMod, sconf, ssD, sData, }
        = window.b$l.apptree({ stdModExportList: {
            initiates_orbit8graph,
            rebuilds_orbit,
            initiates_kepler_config,
        },
    });
    const qIndexToOrbit = sn('qIndexToOrbit', ssD, []);
    return;


    function initiates_kepler_config() {
        sconf.pointDecoration.r = sconf.handleRadius;
        sconf.ro0SquaredDivide2 = sconf.ro0*sconf.ro0 / 2;
    }

    function initiates_orbit8graph() {
        initiates_kepler_config();
        // default media step for orbit models; a lemma that defines
        // its own media_upcreate___part_of_medupcr_basic keeps it
        if (!stdMod.media_upcreate___part_of_medupcr_basic) {
            stdMod.media_upcreate___part_of_medupcr_basic = () => {
                // enables curve move when dragging an entire diagram
                stdMod.createOrUpdateOrbit({});
            };
        }
        if (!sconf.omitGraph) {
            stdMod.graph = stdMod.createsGraph({
                parentDom$: stdMod.legendRoot$,
                customXLegend: stdMod.customXLegend,
            });
        }
        stdMod.creates_createOrUpdateOrbit();
        if (stdMod.calculateMaxGraphValues)
            stdMod.calculateMaxGraphValues();
        stdMod.rebuilds_orbit(); // qIndexToOrbit populated here

        stdMod.creates__gets_orbit_closest_point();

        //:sets parameters of P
        rg.P.qix = Math.floor(sconf.parQ / sconf.delta_q_between_steps);
        var Porb = ssD.qIndexToOrbit[rg.P.qix];
        nspaste(rg.P.pos, Porb.rr);

        // //\\ scenario: coincided P and Q: Q splits first
        rg.P.dragPriority = 10;
        rg.Q.dragPriority = 100;
        if (rg.Qemphasis) {
            rg.Qemphasis.dragPriority = 100;
        }
        // \\// scenario: coincided P and Q: Q splits first

        stdMod.creates_Q8P_sliders();
        if (rg.S.draggableX || rg.S.draggableY) {
            stdMod.creates_S_slider();
        }
        if (rg.A && (rg.A.draggableX || rg.A.draggableY)) {
            stdMod.creates_A_slider();
        }
    }

    function rebuilds_orbit(setMaxGraphValues = false) {
        const Q_STEPS = sconf.Q_STEPS;

        if (stdMod.recalculateOrbitStartAndEnd)
            stdMod.recalculateOrbitStartAndEnd();
        sconf.curveQRange = sconf.orbit_q_end - sconf.orbit_q_start;
        sconf.delta_q_between_steps = sconf.curveQRange / Q_STEPS;

        stdMod.recreates_q2xy();
        stdMod.buildsOrbit();
        stdMod.createOrUpdateOrbit();
        const timeS = qIndexToOrbit[0].timeAtQ;
        const timeE = qIndexToOrbit[Q_STEPS].timeAtQ;
        //The following is needed for some models when q is the free variable
        ssD.timeRange = timeE - timeS;

        stdMod.calculateDqSubstituteActualForce();

        const prevDq = ssD.Dq;
        const prevDt = ssD.Dt;
        ssD.Dq = prevDq !== undefined ? prevDq : sconf.Dq0;
        ssD.Dt = prevDt !== undefined ? prevDt : sconf.Dt0;
        //On an orbit with ends, P needs Dt of the orbit before it, for Q',
        //and Dt after it, for Q. When the orbit is too short for that,
        //such as a line with S close to it, Dt is shortened to the longest
        //that leaves P an orbit point, which is also the longest dragging
        //Q allows. It's fitted from the Dt the reader chose, so it returns
        //to that when the orbit has room again. An unsolvable orbit's
        //times can run backward, so Dt keeps the chosen value then.
        if (sconf.TIME_IS_FREE_VARIABLE && !sconf.CURVE_REVOLVES) {
            if (ssD.DtChosen === undefined) {
                ssD.DtChosen = ssD.Dt;
            }
            ssD.Dt = ssD.solvable ?
                Math.min(ssD.DtChosen, longestDtWithRoomForP()) :
                ssD.DtChosen;
        }
        stdMod.builds_force_plusQ_minusQ_and_related(sData.ULTIM_MAX);
        stdMod.builds_force_plusQ_minusQ_and_related(sData.ULTIM_ACTUAL);
        stdMod.builds_force_plusQ_minusQ_and_related();
        stdMod.builds_orbit_data_graph(setMaxGraphValues);

        //Adjust point P if out of bounds; an unsolvable orbit's times can
        //run backward, which gives P a range that can be partial or empty,
        //so P stays where it was then
        if (ssD.solvable) {
            const qixMin = ssD.qix_P_start;
            const qixMax = ssD.qix_P_end;
            rg.P.qix = Math.max(qixMin, Math.min(qixMax, rg.P.qix));
        }
    }


    ///the longest Dt that leaves P an orbit point with Dt of the orbit on
    ///each side: the time from the point nearest the orbit's middle in
    ///time to the nearer end
    function longestDtWithRoomForP() {
        const Q_STEPS = sconf.Q_STEPS;
        const timeS = qIndexToOrbit[0].timeAtQ;
        const timeE = qIndexToOrbit[Q_STEPS].timeAtQ;
        let longest = 0;
        for (let qix = 0; qix <= Q_STEPS; qix++) {
            const time = qIndexToOrbit[qix].timeAtQ;
            longest = Math.max(longest, Math.min(time - timeS, timeE - time));
        }
        return longest;
    }
})();
