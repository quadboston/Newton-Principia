//The links in the essays that put the diagram in a prepared state.
(function () {
    const {
        stdMod,
        ssD,
        sDomF,
    } = window.b$l.apptree({
    });
    sDomF.setupCapturedLinks = setupCapturedLinks;
    return;


    //a link's class "id-..." names the state in ssD.capture
    function setupCapturedLinks() {
        document.querySelectorAll('.captured-reference').forEach(link => {
            const stateId = link.getAttribute('class').match(/\sid-(\S+)/)[1];
            link.setAttribute('title', 'click to go to episode');
            link.addEventListener('click', () => {
                sDomF.hideBookPicture();
                stdMod.astate_2_rg8model8media?.(ssD.capture[stateId]);
            });
        });
    }
})();
