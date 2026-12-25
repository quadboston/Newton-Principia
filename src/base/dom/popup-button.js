//A message over the diagram, which the reader can click.
(function () {
    const {
        $$,
        ssD,
        sDomN,
        sData,
    } = window.b$l.apptree({
        ssFExportList: {
            createPopupButton,
        },
    });
    return;


    //"buttonId" becomes the button's class, and its name in sData
    function createPopupButton({ caption, buttonId, clickCallback, cssText }) {
        const dom$ = $$.create('div')
            .addClass(buttonId)
            .cssText(cssText)
            .to(sDomN.diagramPane$)
            .on('click', clickCallback)
            .append($$.create('div')
                .css('position', 'relative')
                .css('top', '50%')
                .css('transform', 'translate(0%,-50%)')
                .html(caption)
            );
        sData[buttonId] = { dom$ };
        ssD.lastPopupButton = sData[buttonId];
    }
})();
