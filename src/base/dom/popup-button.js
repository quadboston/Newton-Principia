//\\// Application Entry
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


    function createPopupButton({
        caption,
        buttonId,      //must be safe for JavaScript and CSS
        clickCallback,          //real callback
        cssText,
    }) {
        return ssD.lastPopupButton =
            sData[buttonId] = { dom$: $$.create('div')
            .addClass(buttonId)
            .cssText(cssText)
            .to(sDomN.diagramPane$)
            .on('click', (ev) => {
                clickCallback(ev);
            })
            .append($$.create('div')
                   .css('position', 'relative')
                   .css('top', '50%')
                   .css('transform',  'translate(0%,-50%)')
                   .html(caption)
            )
        }
    }
})();
