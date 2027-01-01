//The links in the essays that put the diagram in a prepared state.
(function () {
    const {
        ssF,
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
            link.setAttribute('title', 'Show this step in the diagram');
            link.addEventListener('click', () => {
                sDomF.hideBookPicture();
                ssF.showState(ssD.capture[stateId]);
            });
        });
    }
})();
