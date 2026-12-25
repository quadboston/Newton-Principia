//*******************************************************************
//          b$l = Beaver $cript Library.
//          Intended to be lite weight JS generic library.
//          Copyright (c) 2018 - 2019 Konstantin Kirillov
//          Licenses: MIT, GPL, GPL2.
//*******************************************************************

// Creates window.b$l, the app's only global, and adds the functions that
// every other file relies on. Must be loaded first.
(function () {
    if (window.b$l) {
        throw new Error('window.b$l is already used by another script');
    }
    const ns = window.b$l = {
        //the b$l of the names of CSS classes, where "$" isn't allowed
        CSS_PREFIX: 'bsl',
        sn,
        haz,
        has,
        eachprop,
        paste,
    };
    return;


    //"Sub-namespace": gets parent[name], after setting it to defaultValue if
    //it's undefined. Lets files share an object whichever of them runs first.
    function sn(name, parent = ns, defaultValue = {}) {
        if (!has(parent, name)) {
            parent[name] = defaultValue;
        }
        return parent[name];
    }

    //gets obj[name], ignoring inherited properties; undefined if there is no
    //such property or no obj
    function haz(obj, name) {
        return hasOwn(obj, name) ? obj[name] : undefined;
    }

    //tells if obj[name] is defined, ignoring inherited properties
    function has(obj, name) {
        return haz(obj, name) !== undefined;
    }

    function hasOwn(obj, name) {
        return !!obj && Object.prototype.hasOwnProperty.call(obj, name);
    }

    //calls callback(value, name, index, count) for each property of obj
    function eachprop(obj, callback) {
        const names = Object.keys(obj);
        names.forEach((name, index) => {
            callback(obj[name], name, index, names.length);
        });
    }

    //Copies the properties of source into target, at every depth, and returns
    //target. Objects and arrays in source are copied, not shared. Properties
    //that only target has stay, so paste({ a: { x: 1 } }, { a: { y: 2 } })
    //returns { a: { x: 1, y: 2 } }. Arrays are combined the same way, item by
    //item, so a longer target keeps its last items.
    function paste(target, source) {
        return source === undefined || source === null ?
               target : combines(target, source);
    }

    //gets what target becomes when source is pasted into it
    function combines(target, source) {
        if (typeof source !== 'object' || source === null) return source;

        if (typeof target !== 'object' || target === null) {
            target = {};
        }
        if (Array.isArray(source) && !Array.isArray(target)) {
            target = Object.assign([], target);
        }
        Object.keys(source).forEach(name => {
            const value = combines(target[name], source[name]);
            //an undefined item of an array leaves target's item as is
            if (value !== undefined || !Array.isArray(source)) {
                target[name] = value;
            }
        });
        return target;
    }
})();
