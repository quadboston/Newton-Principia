//Sets up what a click opens and closes: the list of contents at the top of each
//page, and the details of the books that an essay refers to. Their HTML is:
//      <div class="isclosed">      or "isopen"
//          <div class="trigger-option"> what the reader clicks </div>
//          <div class="trigger-content"> what opens </div>
//      </div>
(function () {
    const { fconf } = window.b$l.apptree({
        sDomFExportList: {
            setupOpeners,
        },
    });
    return;


    function setupOpeners() {
        document.querySelectorAll('.trigger-option').forEach(opener => {
            opener.insertAdjacentHTML('afterbegin', `
                <img class="isclosed" src="${fconf.engineImg}/content-book-closed.png"
                    alt="Closed book icon">
                <img class="isopen" src="${fconf.engineImg}/content-book-opened.png"
                    alt="Open book icon">
            `);
            opener.addEventListener('click', () => {
                const { classList } = opener.parentNode;
                classList.toggle('isopen');
                classList.toggle('isclosed');
                setTooltip(opener);
            });
            //a click elsewhere on the page can close the list of contents
            opener.addEventListener('mouseenter', () => setTooltip(opener));
            setTooltip(opener);
        });
    }

    function setTooltip(opener) {
        const action = opener.parentNode.classList.contains('isopen') ? 'Hide' : 'Show';
        const subject = opener.closest('[book-reference-id]') ? 'book details' : 'contents';
        opener.title = `${action} ${subject}`;
    }
})();
