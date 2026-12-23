// For b$l framework, creates and exports namespace tree
// variables ("placeholders") and useful functions.
(function () {
    const ns        = window.b$l;
    const sn        = ns.sn;
    //simplifies adding test-modules designed for
    //master b$l application,
    const mat       = sn('mat');
    const fapp      = sn('fapp');
    const fconf     = sn('fconf', fapp);
    const sconf     = sn('sconf', fconf);
    ns.nstree       = nstree;
    //true in development, where index.src.html loads this file by itself;
    //false in production, where it's part of prod/app.src.js
    const isOwnScript = /\/ns-tree\.js$/.test(document.currentScript.src);
    let ret = null;
    return;


    function nstree() {
        if (ret !== null) return ret;

        //do this first:
        // var ret = Object( {}, ns );

        //why this function cannot be passed?:
        //let ow = Object.prototype.hasOwnProperty.call;

        let ow = Object.prototype.hasOwnProperty;
        ret = {
            ow: function (ob, prop) { return ow.call(ob, prop); },
            ns,
            nsd: ns.d,

            //:frequent functions
            sn,
            $$: ns.$$,
            own: ns.own,
            haz: ns.haz,
            hazz: ns.hazz,
            ha: ns.ha,
            has: ns.h,
            haf: ns.haf,
            hafa: ns.hafa,
            haff: ns.haff,
            hafff: ns.hafff,
            hafb: ns.hafb,
            han: ns.han,
            globalCss: ns.globalCss,
            url2conf: ns.url2conf,
            eachprop: ns.eachprop,
            mapp: ns.mapp,
            paste: ns.paste,           //todm: remove
            nspaste: ns.paste,
            clonetree: ns.clonetree,
            svgNS: ns.svgNS,

            cssp: ns.CSS_PREFIX,
            nsheap: sn('heap'),
            nsmethods: sn('methods'),
            html: sn('html'),
            bezier: sn('bezier'),
            mat,
            mcurve: sn('mcurve', mat),
            integral: sn('integral', mat),
            dpdec: sn('drag-point-decorator'),
            sv: sn('svg'),
            nssvg: sn('svg'),
            d8dp: sn('d8dp'),
            plugins: sn('plugins'),
            tframes: sn('tframes'),

            fapp,
            fconf,
            sconf,
            sf: sconf, //just providing a shorter name,
            nsconf: sn('conf'),
        };
        if (isOwnScript) {
            ret = throwsOnUnknownNames(ret);
        }
        return ret;
    }

    ///makes a misspelled name in a file's
    ///"var { ... } = window.b$l.apptree({})" an error where it's read,
    ///rather than an undefined variable that fails later;
    ///apptree adds its names to the same object, so they're checked too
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
