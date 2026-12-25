//\\// Application Entry
(function () {
    const {
        $$,
        ssD,
        sDomN,
        sData,
    } = window.b$l.apptree({
        ssFExportList: {
            createButton,
        },
    });
    return;


    function createButton({
        caption,
        buttonUniversalId,      //must be safe for JavaScript and CSS
        clickCallback,          //real callback
        cssText,
    }) {
        return ssD.lastPopupButton =
            sData[buttonUniversalId] = { dom$: $$.create('div')
            .addClass(buttonUniversalId)
            .cssText(cssText)
            .to(sDomN.simSScene$)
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
