//The buttons of the lab, a set of tools for developers. They are above the
//diagram, to the right of the help text.
//With "enableStudylab" set, as in ?conf=sappId=b1sec2prop6,enableStudylab=yes,
//the page has a "lab" button, which shows the others.
(function () {
    const {
        ns, $$,
        fapp, sconf,
        sDomF, sDomN,
        amode,
        ssF,
        stdMod, rg,
        rgtools,
    } = window.b$l.apptree({
    });
    sDomF.createLabButtons = createLabButtons;
    return;


    function createLabButtons() {
        createToolsButton();
        if (sconf.enableCapture) {
            createCaptureButton();
            sDomF.createCaptureWindow();
        }
        if (sconf.enableStudylab) {
            createLabButton();
        }
    }


    //shows the sliders for zoom and line thickness
    function createToolsButton() {
        rgtools.value = 'off';
        createButton('change-tools-button', 'tools', () => {
            const isOn = rgtools.value !== 'on';
            rgtools.value = isOn ? 'on' : 'off';
            fapp.fappRoot$.toggleClass('rgtools', isOn);
            stdMod.model8media_upcreate?.();
        });
    }

    function createCaptureButton() {
        let isOpen = false;
        const button$ = createButton('capture-button', 'capture', () => {
            isOpen = !isOpen;
            if (isOpen) {
                captureState();
                fapp.captureWindow.openWindow();
            } else {
                fapp.captureWindow.closeWindow();
            }
            button$.html(isOpen ? 'close' : 'capture');
        });
        sDomN.captureButton$ = button$;
    }

    function createLabButton() {
        let isOpen = false;
        const button$ = createButton('studylab-button', 'lab', () => {
            isOpen = !isOpen;
            fapp.fappRoot$.toggleClass('studylab', isOpen);
            button$.html(isOpen ? 'close lab' : 'lab');
        });
        button$
            .attr('title', 'tools and theory to study and experiment')
            .css('display', 'block');
    }

    function createButton(cssClass, caption, onClick) {
        return $$.create('div')
            .addClass(cssClass)
            .html(caption)
            .to(sDomN.topMediaControls$)
            .on('click', onClick);
    }


    //A page may have its own function for this.
    function captureState() {
        const state = {};
        const panner = ns.haz(rg, 'diagram-panner');
        if (panner) {
            ns.paste(state, {
                'diagram-panner': { achieved: panner.achieved },
                subessay: amode.subessay,
            });
        }
        (
            ns.haz(stdMod, 'captureAState') ||
            ns.haz(ssF, 'captureAState') ||
            ssF.captureAState_generic
        )(state);
    }
})();
