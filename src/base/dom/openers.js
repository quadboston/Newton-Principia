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
                    alt="Closed book icon" title="Show book credit">
                <img class="isopen" src="${fconf.engineImg}/content-book-opened.png"
                    alt="Open book icon" title="Hide book credit">
            `);
            opener.addEventListener('click', () => {
                const { classList } = opener.parentNode;
                classList.toggle('isopen');
                classList.toggle('isclosed');
            });
        });
    }
})();
