// Collects the objects and functions that the app's files share. A file gets
// the ones it needs with
//
//      const { $$, mat } = window.b$l.nstree();
//
// Files of src/base and contents use apptree (see app-tree.js), which adds
// its own names to the same object.
(function () {
    const ns = window.b$l;
    const { sn } = ns;
    const mat = sn('mat');
    const fapp = sn('fapp');
    const fconf = sn('fconf', fapp);
    const nstreeNames = {
        ns, sn,

        // the page's elements and styles
        $$: ns.$$,
        globalCss: ns.globalCss,
        cssp: ns.CSS_PREFIX,
        svgNS: ns.svgNS,

        // properties of objects
        haz: ns.haz,
        has: ns.has,
        eachprop: ns.eachprop,
        nspaste: ns.paste,

        // the libraries of src/vendor/bsl
        nsmethods: sn('methods'),
        nssvg: sn('svg'),
        mat,
        mcurve: sn('mcurve', mat),
        bezier: sn('bezier'),
        d8dp: sn('d8dp'),
        dpdec: sn('drag-point-decorator'),

        // the app, its settings and those of the page
        fapp,
        fconf,
        sconf: sn('sconf', fconf),
        readsConfigFromUrl: ns.readsConfigFromUrl,
        // functions that create parts of the page
        html: sn('html'),
    };
    // true in development, where index.src.html loads this file by itself;
    // false in production, where it's part of prod/app.src.js
    const isOwnScript = /\/ns-tree\.js$/.test(document.currentScript.src);
    const names = isOwnScript ? throwsOnUnknownNames(nstreeNames) : nstreeNames;
    ns.nstree = () => names;
    return;


    // makes a misspelled name in a file's
    // "const { ... } = window.b$l.apptree({})" an error where it's read,
    // rather than an undefined variable that fails later;
    // apptree adds its names to the same object, so they're checked too
    function throwsOnUnknownNames(names) {
        return new Proxy(names, {
            get(target, name) {
                if (typeof name === 'string' && !(name in target)) {
                    throw new ReferenceError(
                        `nstree and apptree have no "${name}"`);
                }
                return target[name];
            },
        });
    }
})();
