//*******************************************************************
//          b$l = Beaver $cript Library.
//          Intended to be lite weight JS generic library.
//          Copyright (c) 2018 - 2019 Konstantin Kirillov
//          Licenses: MIT, GPL, GPL2.
//*******************************************************************

// //\\// Super-module of b$l framework. Must be executed first
//        Checks if there is a conflict in global namespace with this library name.
//
//        Creates only one global: window[ APP_NAME ]
//        jQuery can be added with no collision.


(function () {
    const APP_NAME        = 'b$l';

    const ns = setAppNamespace();
    return;


    function setAppNamespace() {
        const uniqueEarthWide = 'iamniquelks8e00w-e9jalknfnaegha;s[snfs=sieuhba;fkleub92784bna';
        const shortcutInClosure_for_speed = Object.prototype.hasOwnProperty;
        const undef = (function (und) { return und; })();

        let ns = window[APP_NAME];
        if (ns) {
            if (ns[uniqueEarthWide]) { return ns; }
            //.lets community to take care about this app
            throw new Error(
                 'global name collision: the window["' + APP_NAME +
                 '"] already exists in web-browser'
            );
        } else {
            ns = window[APP_NAME] = {};
            ns[uniqueEarthWide] = true;
            ns.sn = sn;

            ns.CSS_PREFIX = APP_NAME.replace(/\$/g, 's');

            //:more good goodies
            ns.haf = haf;
            ns.hafa = hafa;
            ns.hafb = hafb;
            ns.haff = haff;
            ns.hafff = hafff;
            ns.haz = haz; //returns own prop if any
            ns.h = has;
            return ns;
        }

        ///Returns own property if property does exist.
        ///Otherwise, returns object of type "undefined".
        function haz(obj, property) {
            if (!obj) return undef;
            return shortcutInClosure_for_speed.call(obj, property) ?
                   obj[property] : undef;
        };

        ///Returns object's property if property does exist. Otherwise, returns empty function.
        function haf(obj, property) {
            return shortcutInClosure_for_speed.call(obj, property) ?
                   obj[property] : ()=>{};
        };


        ///Returns object's property if property does exist. Otherwise, returns empty function.
        ///"Property" is supposed to be of function type.
        ///todm this function should replace haf,
        function hafa(obj, property) {
            return obj && shortcutInClosure_for_speed.call(obj, property) ?
                   obj[property] : ()=>{};
        };


        ///Returns function bound to object
        function hafb(obj, property) {
            return shortcutInClosure_for_speed.call(obj, property) ?
                   obj[property].bind(obj) : ()=>{};
        };

        ///If prop exist, executes it as a function with empty args, and
        ///               returns function's return.
        ///Otherwise,     returns 'undefined' value.
        function haff(obj, property) {
            if (shortcutInClosure_for_speed.call(obj, property)) {
                if (typeof obj[property] === 'function') {
                    const ret = obj[property]();
                    return ret;
                }
            }
        }

        ///todm: use this fun. to replace haff,
        ///calls object property with empty args,
        ///If call to prop succedes, then returns a result of this call.
        ///Otherwise, returns null.
        function hafff(obj, property) {
            let ret = null;
            if (obj && typeof obj === 'object') {
                if (shortcutInClosure_for_speed.call(obj, property)) {
                    if (typeof obj[property] === 'function') {
                        ret = obj[property]();
                    }
                }
            }
            return ret;
        }

        ///Returns parent object only if own property exists. Otherwise, returns false.
        function has(obj, property) {
            if (!obj) return false;
            return shortcutInClosure_for_speed.call(obj, property) &&
                   typeof obj[property] !== 'undefined' ? obj : false;
        };

        ///In plain words: makes-sure object-property exists and returns it.
        ///Input: optional emptyTemplate is assigned to parentNS if
        ///       "subname" is missed
        function sn(
            subname,
            parentNS,
            emptyTemplate, //any value: 1, '', null, {}, [], ...
        ) {
            parentNS = parentNS || ns;
            if (
                shortcutInClosure_for_speed.call(parentNS, subname) &&
                typeof parentNS[subname] !== 'undefined'
            ) {
                return parentNS[subname];
            }
            const sns = parentNS[subname] = typeof emptyTemplate !== 'undefined' ?
                                            emptyTemplate : {};
            return sns;
        }
    }
})();


(function () {
    const ns = window.b$l;


    ///sugar for Object.keys( obj ).forEach ...
    ns.eachprop = function (obj, callBack) {
        const keys = Object.keys(obj);
        keys.forEach(function (key, kix) {
            callBack(obj[key], key, kix, keys.length);
        });
        return keys;
    };

    ///	Purpose:		Cloning object trees by value.

    // edge-calse does not work: see below as
    // edge-calse does not work: the only problem is when wall_preserved.length is defined.
    // see other edge cases with token "throw" below

    //	Detais:			Makes wall a correct paste of paper when
    //						both wall and paper do not have arrays in their trees;
    //					otherwise, ( "arrayflict" case)
    //						non-array obj.W can be overriden with array [] and with A which may
    //						break outside reference w = obj.W which still points to the former W.
    //					Infinite recursion is not protected.
    //	Comparision:	of arrayflicts with jQuery.extend
    //						wall = {...} paper [...]
    //							in jQuery - this is an obligation of programmer to make wall [...]
    //							in tp	-	wall is brutally replaced with []. Not extended,  //TODM possibly fix
    //										but return result is correct possibly except numerics in wall_preserved.
    //						in deeper levels of arrayflict
    //							in jQuery	- new [] is generated
    //							in tp		- new [] is generated
    //							in jQuery	- numeric and non-numeric properties of wall.....non-arr are "killed"
    //							in tp		- numeric and non-numeric properties of wall.....non-arr are preserved
    //					in jQuery	- all prototype levels are copied
    //					in tp		- only ownProperties are copied
    //
    //	Results in:		changed wall properties.
    //	Returns:		combined clone of paper to wall.
    const paste_non_arrays = ns.paste = function (wall, paper, level) {
        level = level || 0;
        const t = typeof paper;

        //.Arguments sugar: pasting nothing does not change wall
        if (!level && (t === 'undefined' || paper === null)) return wall;

        //.Returns back non-object-type value
        if (t === 'undefined' || t === 'string' || t === 'boolean' || t === 'number' || t === 'function' || paper === null) {
            return paper;
        }

        ///Paper is non-void array or object. If wall do not "match" the paper, making wall an object.
        if (typeof wall !== 'object' || wall === null) {
            wall = {};
        }

        const isArrayPaper = Array.isArray(paper);
        if (isArrayPaper && !Array.isArray(wall)) {
            ////Paper is array and wall is not. Morthing wall to array but preserve its properties.
            const wall_preserved = wall;
            wall = [];
            //.Returns preserved wall's properties to wall-as-array.
            if (typeof wall_preserved.length !== 'undefined') {
                ////edge-calse does not work: the only problem is when wall_preserved.length is defined.
                ////todm: the only problem is when wall_preserved.length is defined.
                throw new Error("copying array to object with" +
                                " existing object.length property");
            }
            paste_non_arrays(wall, wall_preserved, level);
        };

        ///Now both wall and paper are objects of the same type. Pasting their properties.
        const hasOwn	= Object.prototype.hasOwnProperty;
        for (const p in paper) {
            if (hasOwn.call(paper, p)) { //when works on arrays, then not fails on 'length'? bs "length" is notOwnProperty
                if (p !== 'length') {
                    //paper[ p ];
                        const theValue = paste_non_arrays(wall[p], paper[p], level+1);

                        if (!(isArrayPaper && typeof theValue === 'undefined')) {
                            wall[p]		= theValue;
                        }
                } else {
                    throw new Error(
                        'The subroutine, paste_non_arrays,' +
                        'does not allow to copy property "length".');
                }
            }
        }
        return wall;
    };// ...paste_non_arrays=function...
})();
