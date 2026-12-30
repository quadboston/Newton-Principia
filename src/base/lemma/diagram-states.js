// Puts the diagram in the state for a tab, a corollary, or a link in the text.
//
// A page prepares states of the diagram in ssD.capture, by name. A state has
// new values for registered objects, such as { A: { pos: [1, 2] } }, which are
// copied to rg. Three things bring up a state:
//   links in the text, with the state's name in their class (captured-links.js)
//   ssD.tabStates, a list of what to do when a tab or a corollary opens:
//       when(amode)  tells if the item applies
//       rg           values to copy to rg
//       captured     name of a state to bring up; the last one counts
//   ssF.amode2rgstate(captured), a function of the page, for the same purpose;
//       it gets the name chosen so far and returns the name to use
(function () {
    const {
        nspaste, eachprop, haz,
        fapp, sconf, ssF, ssD, rg, sDomF,
        stdMod, amode,
    } = window.b$l.apptree({
        ssFExportList: {
            prepareSubessay,
            showState,
            captureRegistry,
        },
    });
    return;


    // Prepares the diagram for the chosen tab and subessay, amode. Runs when
    // the page loads and when the reader chooses another. The caller draws
    // the diagram afterwards.
    function prepareSubessay() {
        setSceneClasses();

        let captured = null;
        ssD.tabStates?.forEach(tabState => {
            if (!tabState.when(amode)) return;
            nspaste(rg, tabState.rg);
            captured = tabState.captured || captured;
        });
        setConditionalDrag();
        if (haz(ssF, 'amode2rgstate')) {
            captured = ssF.amode2rgstate(captured);
        }

        // every tab starts with the book's diagram behind the model
        if (stdMod.bookPicture.hasImage) {
            sDomF.showBookPicture();
        } else {
            // without the book's diagram there is nothing for interaction
            // to reveal, so letters show from the start
            rg.isModelRevealed = true;
        }
        applyState(captured && ssD.capture[captured]);
    }

    // The style sheets show and hide shapes by these classes.
    function setSceneClasses() {
        const { logic_phase, aspect, subessay } = amode;
        stdMod.svgScene$().setAttribute('class',
            `bsl--svgscene logic_phase--${logic_phase} aspect--${aspect} ` +
            `subessay--${subessay}`);
    }

    // A point with the setting conditionalDrag, such as
    // 'logic_phase--proof subessay--goal', can be dragged only in those tabs
    // and subessays.
    function setConditionalDrag() {
        const { logic_phase, aspect, subessay } = amode;
        const current = [
            `logic_phase--${logic_phase}`, `aspect--${aspect}`, `subessay--${subessay}`,
        ];
        eachprop(rg, point => {
            const places = haz(point, 'conditionalDrag');
            if (places) {
                point.hideD8Dpoint =
                    !places.split(' ').some(place => current.includes(place));
            }
        });
    }


    // Brings up a state and draws the diagram.
    function showState(state) {
        applyState(state);
        stdMod.media_upcreate();
    }

    // Copies the state, if any, to rg and calculates the model.
    function applyState(state) {
        if (state) {
            // the lab's captures also have the subessay they were made in
            const { subessay, ...values } = state;
            nspaste(rg, values);
            if (subessay) {
                amode.subessay = subessay;
            }

            // where the reader had moved the diagram
            const origin = state['diagram-panner']?.achieved?.achieved;
            if (origin) {
                sconf.modorInPicX = origin[0];
                sconf.modorInPicY = origin[1];
            }
        }
        stdMod.model_upcreate?.(); // the glossary and Lemma 4 have no model
    }


    // Captures the values of all registered objects, for the lab.
    function captureRegistry() {
        const state = {};
        eachprop(rg, (value, name) => {
            if (typeof value !== 'function' && name !== 'main-legend' && name !== 'rgId') {
                nspaste(state, { [name]: value });
            }
        });
        fapp.captureState(state);
    }
})();
