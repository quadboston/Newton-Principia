(function () {
    const {
        fmethods,
        stdMod,
        ssD,
        sDomF,
    } = window.b$l.apptree({
    });
    fmethods.setupCapturerEvents = setupCapturerEvents;
    return;


    ///===================================================
    /// sets click event for each capture reference
    ///  "captured reference" can be found in essay text
    ///===================================================
    function setupCapturerEvents() {
        const links = document.querySelectorAll('.captured-reference');
        links.forEach(link => {
            const match = link.getAttribute('class').match(/\sid-(\S+)/);
            link.setAttribute('title', 'click to go to episode');
            link.addEventListener('click', function () {
                executeCapturedState(match[1]);
            });
        });
    };

    function executeCapturedState(captureKeyName) {
        sDomF.detected_user_interaction_effect();
        stdMod.astate_2_rg8model8media?.(ssD.capture[captureKeyName]);
    }
})();
