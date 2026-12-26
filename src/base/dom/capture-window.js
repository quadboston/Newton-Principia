//The window of the lab that lists the captured states of the diagram as text,
//ready to be copied into a page's code.
(function () {
    const {
        ns, $$,
        sDomF, sDomN, fapp,
        stdMod,
    } = window.b$l.apptree({
    });
    sDomF.createCaptureWindow = createCaptureWindow;
    return;


    function createCaptureWindow() {
        const states = [];
        const dom$ = $$.create('textarea')
            .attr('disabled', '')
            .to(sDomN.topMediaControls$);
        dom$().style.cssText = `
            position    : absolute;
            display     : none;
            width       : 80%;
            height      : 300px;
            left        : 50%;
            transform   : translate(-50%, 0);
            font-size   : 11px;
            z-index     : 1111111;
        `;

        fapp.captureState = state => {
            states.push(ns.paste({}, state));
            dom$.html(JSON.stringify({ ...states }, null, '    '));
            dom$().scrollTop = dom$().scrollHeight;
            document.querySelectorAll('.original-text.chosen').forEach(text => {
                addBookmarks(text, states);
            });
        };
        fapp.captureWindow = {
            openWindow() {
                const top = sDomN.captureButton$.box().top -
                    sDomN.topMediaControls$.box().top + 50;
                dom$.css('display', 'block').css('top', top + 'px');
            },
            closeWindow() {
                dom$.css('display', 'none');
            },
        };
    }

    //Adds a link below the essay's text for each captured state that has none.
    function addBookmarks(text, states) {
        states.forEach((state, index) => {
            const cssClass = 'captured-state-' + index;
            if (text.querySelector('.' + cssClass)) return;
            if (index === 0) {
                text.appendChild($$.create('pre').html('\ncaptures:\n')());
            }
            const bookmark$ = $$.create('a')
                .attr('href', '#')
                .attr('title', 'click to go to bookmark ' + index)
                .addClass(cssClass)
                .on('click', () => { stdMod.astate_2_rg8model8media?.(state); })
                .html(index + ' ');
            text.appendChild(bookmark$());
        });
    }
})();
