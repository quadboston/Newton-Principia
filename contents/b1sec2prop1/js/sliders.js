// The sliders of the time and of the time step Δt, below the diagram.
(function () {
    const {
        sconf, ssF, rg, stdMod,
    } = window.b$l.apptree({
        stdModExportList: { createsSliders, updatesSliders },
    });
    return;


    // called once, when the page loads
    function createsSliders() {
        ssF.createPageSlider({
            name: 'timeSlider',
            topicId: 'time',
            maxValue: sconf.timeRange,
            dragTo: dragsTimeTo,
        });
        ssF.createPageSlider({
            name: 'dtSlider',
            topicId: 'dt',
            maxValue: sconf.initialTimeStep,
            dragTo: dragsDtTo,
        });
    }

    // places the handles and writes the values; called at each drawing
    function updatesSliders() {
        const timeStep = rg.dtSlider.value;
        // the time shown is a whole number of time steps: a new step counts
        // from its last quarter, when the body appears at the next point
        const stepsShown = rg.stepsDone + (rg.quarter === 3 ? 1 : 0);
        ssF.updatePageSlider(rg.timeSlider, 'time = ' + (stepsShown * timeStep).toFixed(2));
        ssF.updatePageSlider(rg.dtSlider, '∆t = ' + timeStep.toFixed(2));
    }


    //==============================================
    // //\\ when the reader drags a handle
    //==============================================
    // the path stays the same
    function dragsTimeTo(value) {
        stdMod.setsTime(value);
        stdMod.media_upcreate();
    }

    function dragsDtTo(value) {
        rg.dtSlider.value = Math.max(
            sconf.minTimeStep, Math.min(sconf.initialTimeStep, value));
        stdMod.model_upcreate();
        stdMod.media_upcreate();
    }
    //==============================================
    // \\// when the reader drags a handle
    //==============================================
})();
