(function () {
    const {
        ns, $$,
        sDomN, fapp,
        stdMod,
    } = window.b$l.apptree({
        sDomFExportList: {
            createCaptureWindow,
        },
    });
    return;


    function createCaptureWindow() {
        ///this thing collects captured states:
        /// api: capturePoint - count of currently captured states
        ///      captured -
        ///      pix in code below - id of captured data in string form
        const cap = fapp.captureWindow = { capturePoint: 0, captured: {} };

        ///establishes capture
        fapp.captureState = function (captureData) {
            captureData = ns.paste({}, captureData);

            cap.captured[''+cap.capturePoint] = captureData;
            const captureText = JSON.stringify(cap.captured, null, '    ');
            dom$.html(captureText);
            dom$().scrollTop = dom$().scrollHeight;
            cap.capturePoint++;

            ///apparently texts is an essay which is currently chosen,
            ///           texts will append captured bookmarks
            const texts = document.querySelectorAll('.original-text.chosen');
            for (let ix = 0, len = texts.length; ix < len; ix++) {
                const etext = texts[ix];
                ns.eachprop(cap.captured, (prop, pix) => {
                    const stateMark = 'captured-state-'+pix;
                    const capturedEl = etext.querySelector('.'+stateMark);

                    ///adds new capture link
                    if (!capturedEl) {
                        if (pix === '0') {
                            etext.appendChild($$.create('pre').html('\ncaptures:\n')());
                        }
                        const capturedEl$ = $$.create('a')
                            .attr('href', '#')
                            .attr('title', 'click to go to bookmark ' + pix)
                            .addClass(stateMark)

                            ///*******************************************
                            ///changes the state by click on bookmark
                            ///*******************************************
                            .on('click', ()=> {
                                ////prevents code-crash if subapp does
                                //// not define "appState__2..."
                                stdMod.astate_2_rg8model8media?.(
                                        cap.captured[pix],);
                                })
                            .html(pix + ' ')
                            ;
                        etext.appendChild(capturedEl$());
                    }
                })
            }
        };
        fapp.captureWindow.closeWindow = function () {
            dom$.css('display', 'none');
        };
        fapp.captureWindow.openWindow = function () {
            const top = sDomN.captureButton$.box().top - sDomN.topMediaControls$.box().top + 50;
            dom$
                .css('display', 'block')
                .css('top', top + 'px')
                ;
        };
        const dom$ = $$
            .create('textarea')
            .attr('disabled', '')
            .to(sDomN.topMediaControls$)
            ;
        const top = sDomN.captureButton$.box().top - sDomN.topMediaControls$.box().top + 50;
        dom$().style.cssText = `
            position    : absolute;
            display     : none;
            top         : ${top}px;
            width       : 80%;
            height      : 300px;
            left        : 50%;
            transform   : translate(-50%, 0);
            font-size   : 11px;
            z-index     : 1111111;
        `;
    };
})();
