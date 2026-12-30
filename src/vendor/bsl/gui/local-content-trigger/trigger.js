{
    //================================
    // //\\ to link to app
    //================================
    let { fconf, nsmethods } = window.b$l.nstree();
    nsmethods.establishesContentTriggers = establishesContentTriggers;
    //================================
    // \\// to link to app
    //================================

    function establishesContentTriggers() {
        //================================
        // //\\ to link to app
        //      based on b$l framwork
        //================================
        const IMAGE_PATH = fconf.engineImg;
        //================================
        // \\// to link to app
        //================================

        ///distributes images
        var divs = document.querySelectorAll('.trigger-option').forEach(div => {
            div.innerHTML = `
                <img class="isclosed" src="${IMAGE_PATH}/content-book-closed.png"
					alt="Closed book icon" title="Show book credit">
                <img class="isopen" src="${IMAGE_PATH}/content-book-opened.png"
					alt="Open book icon" title="Hide book credit">
            ` + div.innerHTML;
        });
        var divs = document.querySelectorAll('div.trigger-option').forEach(div => {
            div.addEventListener('click', clicker);
        });

        function clicker() {
            let p = this.parentNode;
            p.className = p.className === 'isopen' ? 'isclosed' : 'isopen';
        }
    }
}
