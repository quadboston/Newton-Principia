// For b$l framework, creates and exports namespace tree
// variables ("placeholders") and useful functions.
(function() {

const ns        = window.b$l;
const sn        = ns.sn;
//simplifies adding test-modules designed for
//master b$l application,
const mat       = sn('mat');
ns.nstree       = nstree;

//true in development, where index.src.html loads this file by itself;
//false in production, where it's part of prod/app.src.js
const isOwnScript = /\/ns-tree\.js$/.test(document.currentScript.src);

let ret = null;
return;


function nstree(){
    if( ret !== null ) return ret;
    //do this first:
    // var ret = Object( {}, ns );

    //why this function cannot be passed?:
    //let ow = Object.prototype.hasOwnProperty.call;

    //pushes an array pusher to pushee arr
    //fails: Array.prototype.push.apply,
    ns.apush = function( arr, pusher ) {
        arr.push.apply( arr, pusher )
    };

    let ow = Object.prototype.hasOwnProperty;
    ret = {
        __proto__:null,
        ow          : function( ob, prop ) { return ow.call( ob, prop ); },
        ns,
        nsd         : ns.d,

        //:frequent functions
        sn,
        $$          : ns.$$,
        haz         : ns.haz,
        hob         : ns.hob,
        hazz        : ns.hazz,
        ha          : ns.ha,
        has         : ns.has,
        haf         : ns.haf,
        hafa        : ns.hafa,
        haff        : ns.haff,
        hafff       : ns.hafff,
        hafb        : ns.hafb,
        han         : ns.han,
        stripp      : ns.stripp,
        gloCss      : ns.gloCss,
        url2conf    : ns.url2conf,
        eachprop    : ns.eachprop,
        eachvalue   : ns.eachvalue,
        mapp        : ns.mapp,
        paste       : ns.paste,           //todm: remove
        nspaste     : ns.paste,
        arrover     : ns.arrover,
        clonetree   : ns.clonetree,
        svgNS       : ns.svgNS,
        objpath2value : ns.objpath2value,

        cssp        : ns.CSS_PREFIX,
        nsheap      : sn('heap'),
        nsmethods   : sn('methods'),
        html        : sn('html'),
        bezier      : sn('bezier'),
        mat,
        mcurve      : sn( 'mcurve', mat ),
        integral    : sn( 'integral', mat ),
        chemistry   : sn('chemistry'),
        dpdec       : sn('drag-point-decorator'),
        nssvg       : sn('svg'),
        d8dp        : sn( 'd8dp' ),
        plugins     : sn('plugins'),
        tframes     : sn('tframes'),

        fapp        : ns.fapp,
        sapp        : ns.sapp,
        fconf       : ns.fconf,
        sconf       : ns.sconf,
        sf          : ns.sconf, //just providing shorter alias,
        apush       : ns.apush,
    };
    if (isOwnScript) {
        ////this makes developer's life slightly easier:
        ////if developer misspelled property which is to
        ////be exported, say into file sconf.js, then
        ////this throws run time error:
        ret = throwsOnUnknownNames(ret);
    }
    return ret;
}

///makes a misspelled name in a file's
///"var { ... } = window.b$l.atree({})" an error where it's read,
///rather than an undefined variable that fails later;
///atree adds its names to the same object, so they're checked too
function throwsOnUnknownNames(names) {
    return new Proxy(names, {
        get(target, name) {
            //because of nstree is created with __proto__:null,
            //then "name in target" is sufficient:
            //we don't need
            //"Object.prototype.hasOwnProperty.call( target, name )"
            if (typeof name === 'string' && !(name in target)) {
                throw new ReferenceError(
                    `nstree and atree do not export name "${name}"`);
            }
            return target[name];
        },
    });
}
})();
