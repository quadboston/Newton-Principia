// Creates the objects that the app's files share, and apptree, which gives
// them to a file. A file starts like this:
//
//      const { rg, stdMod } = window.b$l.apptree({
//          stdModExportList: { drawsPath },
//      });
//
// It gets the names it asks for, and shares its function drawsPath with the
// other files, as stdMod.drawsPath. The names of nstree (see ns-tree.js) can
// be asked for, too.
(function () {
    const names = window.b$l.nstree();
    const { ns, sn, fapp, sconf } = names;

    // functions and data that all pages have
    const ssF = sn('ssFunctions', fapp);
    const ssD = sn('ssData', fapp);

    // the page: its diagram, its text and what the reader has chosen
    const sapp = sn('sapp');
    // functions and data of the diagram; a page can add its own
    const stdMod = sn('stdMod', sapp);
    // functions and elements of the page's HTML
    const sDomF = sn('dfunctions', sapp);
    const sDomN = sn('dnative', sapp);
    // the open tab, version and subessay
    const amode = sapp.mode = { logic_phase: '', aspect: '', subessay: '' };

    Object.assign(names, {
        ssF, ssD, sapp, stdMod, sDomF, sDomN, amode,
        // other data of the page
        sData: sn('sappDat', sapp),

        // the registry of the diagram's points, lines and other objects,
        // see registry.js
        rg: sapp.rg,
        toreg: sapp.toreg,
        topos: sapp.topos,

        // the text, see load-essays.js
        essays: sn('essays', ssD),
        // states of the diagram, see diagram-states.js
        capture: sn('capture', ssD),
        // positions in the book's picture, see expands-conf.js
        originalPoints: sn('originalPoints', sconf),

        // colors and links of the topics, see topic-colors.js and
        // topic-links.js
        topicColors_repo: sn('fixed-colors', ssD),
        topicColors_repo_camel2col: sn('fixed-colors-original-id', ssD),
        topicStyles: sn('topicStyles', ssD),
        topicLinks: sn('topicLinks', ssD, []),
        topicLinksByConfig: sn('topicLinksByConfig', ssD),

        // the layout of the window, see page-layout.js
        wrkwin: sn('wrkwin', ssD),
        // styles made by code, see dispatch-css.js
        engCssMs: sn('engCssMs'),
        // the reader's choices for all pages, see user-options.js
        userOptions: sn('userOptions', fapp),
        // tells if the lab's tools are on, see lab-buttons.js
        rgtools: sn('tools', ssD),
    });
    ns.apptree = apptree;
    return;


    // A later file can replace a function by exporting the same name.
    function apptree({ stdModExportList, ssFExportList, sDomFExportList }) {
        Object.assign(stdMod, stdModExportList);
        Object.assign(ssF, ssFExportList);
        Object.assign(sDomF, sDomFExportList);
        return names;
    }
})();
