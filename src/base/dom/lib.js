//\\// Application Entry
(function () {
    var {
        sn,
        $$,
        ssF, ssD,
        sDomN,
        sData,
        stdMod,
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
        var butt = ssD.lastPopupButton =
            sData[buttonUniversalId] = { dom$: $$.create('div')
            .addClass(buttonUniversalId)
            .cssText(cssText)
            .to(sDomN.simSScene$)
            .on('click', (ev) => {
                clickCallback && clickCallback(ev);
            })
            .append($$.create('div')
                   .css('position', 'relative')
                   .css('top', '50%')
                   .css('transform',  'translate(0%,-50%)')
                   .html(caption)
            )
        }

        var unlockButton = sn('unlockButton', stdMod);
        unlockButton[buttonUniversalId] = function (doUnlock) {
            butt.dom$.css('display', doUnlock ? 'block' : 'none');
        }
        return butt;
    }
})();
