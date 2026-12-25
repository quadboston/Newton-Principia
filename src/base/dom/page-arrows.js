(function () {
    const {
        ns,
        fconf,
        sDomF, sDomN,
    } = window.b$l.apptree({
    });
    sDomF.setupPageArrow = setupPageArrow;
    return;


    function setupPageArrow(direction) {
        const pager$ = direction === 'right' ? sDomN.rightButton$ :
                     sDomN.leftButton$;

        const mList = fconf.sappId2lemmaDef[fconf.sappId];
        const allowedIx = mList.allowedIx;
        const next = direction === 'right' ? allowedIx + 1 : allowedIx - 1;
        if (next >= fconf.ix2lemmaDefAllowed.length || next < 0 ||
            fconf.ix2lemmaDefAllowed[next].sappId === 'home-pane'
        ) {
            pager$.addClass('non-displayed');
        } else {
            const nextSapp = fconf.ix2lemmaDefAllowed[next];

            const newLoc = window.location.pathname + '?conf=' +
                'sappId=' + nextSapp.sappId +
                ',logic_phaseId=claim,aspectId=' + ns.DEFAULT_ASPECT_ID;

            pager$.html(direction === 'right' ?
                '<img alt="forward arrow" src="' + fconf.engineImg +
                '/right-page-triangle.svg"> ' :
                '<img alt="back arrow" src="' + fconf.engineImg +
                '/back-arrow-link.svg">');

            pager$.attr('title', "Go to " + nextSapp.caption);
            pager$.removeClass('non-displayed');
            pager$.on('click', function () {
                window.location = newLoc;
            });
        }
    }
})();
