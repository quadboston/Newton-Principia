// The slider of the time, below the diagram. Its right end is the time in
// which the outer body goes around once.
(function () {
    const {
        ssF, rg, stdMod,
    } = window.b$l.apptree({
        stdModExportList: { createTimeSlider, updateTimeSlider },
    });
    return;


    // called once, when the page loads
    function createTimeSlider() {
        ssF.createPageSlider({
            name: 'timeSlider',
            topicId: 'time',
            handleRadius: 7,
            dragTo: time => {
                rg.timeSlider.value = time;
                stdMod.model8media_upcreate();
            },
        });
    }

    // called at each drawing
    function updateTimeSlider() {
        const { timeSlider, periods } = rg;
        timeSlider.maxValue = periods.outer;
        ssF.updatePageSlider(timeSlider, 'time = ' + timeSlider.value.toFixed(2));
    }
})();
