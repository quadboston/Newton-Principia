//The arrows at the top of the page, to the previous and the next page.
(function () {
    const {
        ns,
        fconf,
        sDomF, sDomN,
    } = window.b$l.apptree({
    });
    sDomF.setupPageArrows = setupPageArrows;
    return;


    function setupPageArrows() {
        const pages = fconf.ix2lemmaDefAllowed;
        const index = fconf.sappId2lemmaDef[fconf.sappId].allowedIx;
        setupArrow(sDomN.leftButton$, pages[index - 1],
            `<img alt="back arrow" src="${fconf.engineImg}/back-arrow-link.svg">`);
        setupArrow(sDomN.rightButton$, pages[index + 1],
            `<img alt="forward arrow" src="${fconf.engineImg}/right-page-triangle.svg"> `);
    }

    //hides the arrow if there is no page for it, or only the front page
    function setupArrow(arrow$, page, image) {
        if (!page || page.sappId === 'home-pane') {
            arrow$.addClass('non-displayed');
            return;
        }
        //a tooltip can't show the tags that a caption may have
        const caption = page.caption.replace(/<[^>]*>/g, '');
        arrow$
            .html(image)
            .attr('title', 'Go to ' + caption)
            .on('click', () => {
                window.location = `${window.location.pathname}?conf=sappId=${page.sappId}` +
                    `,logic_phaseId=claim,aspectId=${ns.DEFAULT_ASPECT_ID}`;
            });
    }
})();
