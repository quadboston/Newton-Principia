//*******************************************************************
//          b$l = Beaver $cript Library.
//          Intended to be lite weight JS generic library.
//          Copyright (c) 2018 - 2019 Konstantin Kirillov
//          Licenses: MIT, GPL, GPL2.
//*******************************************************************

// //\\// Super-module of b$l framework. Must be executed first
//        Checks if there is a conflict in global namespace with this library name.
//        Adds ns.$$ - lite weight dom wrap.
//
//        Creates only one global: window[ APP_NAME ]
//        jQuery can be added with no collision.


(function () {
    var APP_NAME        = 'b$l';

    var ns = setAppNamespace();
    setDomWrap(ns);
    return;


    function setAppNamespace() {
        var uniqueEarthWide = 'iamniquelks8e00w-e9jalknfnaegha;s[snfs=sieuhba;fkleub92784bna';
        var shortcutInClosure_for_speed = Object.prototype.hasOwnProperty;
        var undef = (function (und) { return und; })();

        var ns = window[APP_NAME];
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
                    var ret = obj[property]();
                    return ret;
                }
            }
        }

        ///todm: use this fun. to replace haff,
        ///calls object property with empty args,
        ///If call to prop succedes, then returns a result of this call.
        ///Otherwise, returns null.
        function hafff(obj, property) {
            var ret = null;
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
            var sns = parentNS[subname] = typeof emptyTemplate !== 'undefined' ?
                                            emptyTemplate : {};
            return sns;
        }
    }


    //***************************************************************************
    // //\\ dom manipulation library. ns.$$.
    //***************************************************************************
    function setDomWrap(ns) {
        // //\\ helpers
        ns.svgNS = "http://www.w3.org/2000/svg";

        // //\\ DOM wrap
        //      for chains
        //      simple jQuery replacement, which
        //      can coexist with jQuery,
        var $$ = ns.$$ =
        (function () {
            ///syntax sugar to supply object in two forms: wrapped into $$ or naked
            function alt(obj) {
                return (typeof obj === 'function' ? obj() : obj);
            }

            var gen = function () {
                var ctxEl = null;
                var methods = {
                    //.wraps flat-dom-object-into-platform
                    $: function (obj)                 { ctxEl = obj                                            },

                    children: function (callback, obj) {
                       ctxEl = obj || ctxEl;
                       if (!(ctxEl && ctxEl.children)) return;
                       [].forEach.call(ctxEl.children, function (child, ix) {
                           if (child && child.style.display !== 'none') {
                               callback(child, ix);
                           }
                       });
                    },

                    c: function (type)                { ctxEl =                document.createElement(type); },

                    // //\\ information providers
                    box: function (obj)                 { obj = obj || null;
                                                              ctxEl = obj || ctxEl;
                                                              return ctxEl && ctxEl.getBoundingClientRect();
                                                            },
                    _html: function (obj)               { obj = obj || null;
                                                              ctxEl = obj || ctxEl;
                                                              return ctxEl && ctxEl.innerHTML;
                                                            },
                    // \\// information providers

                    svg: function ()                      { ctxEl =                document.createElementNS(ns.svgNS, 'svg'); },
                    cNS: function (type)                { ctxEl =                document.createElementNS(ns.svgNS, type); },
                    a: function (attr, text, obj)     { ctxEl = obj || ctxEl;  ctxEl.setAttribute(attr, text); },

                    //https://developer.mozilla.org/en-US/docs/Web/SVG/Namespaces_Crash_Course#Scripting_in_namespaced_XML
                    //for consistency ...(null, ... whys is this "consistency" ... ? the must be a cowpath ...
                    //https://stackoverflow.com/questions/35057909/difference-between-setattribute-and-setattributensnull
                    //it seems does not matter at all how to write setAttribute: as setAttribute or setAttributeNS:
                    aNS: function (attr, text, obj)     { ctxEl = obj || ctxEl;  ctxEl.setAttributeNS(null, attr, text); },

                    to: function (to, obj)             { ctxEl = obj || ctxEl;  alt(to).appendChild(ctxEl); },

                    //API: ch is an array of racks or single rack:
                    //     rack is a wrapped element or raw DOM element
                    ch: function (ch, obj)             { ctxEl = obj || ctxEl;
                                                              //.encourages syntax for alternatively empty list of children
                                                              //.$$.ch( obj ? ... : ... )
                                                              if (!ch) return;

                                                              if (Array.isArray(ch)) {
                                                                ///if array, then adds children in sequence
                                                                ch.forEach(function (child) {
                                                                    child && ctxEl.appendChild(alt(child));
                                                                });
                                                              } else {
                                                                ctxEl.appendChild(alt(ch));
                                                              }
                                                            },
                    e: function (type, callback, obj) { ctxEl = obj || ctxEl;  ctxEl.addEventListener(type, callback); },
                    css: function (name, value, obj)    { ctxEl = obj || ctxEl;  ctxEl.style[name] = value; },
                    csst: function (value, obj)          { ctxEl = obj || ctxEl;  ctxEl.style.cssText = value; },
                    html: function (html, obj)           { ctxEl = obj || ctxEl;  ctxEl.innerHTML = html; },


                    ///adds class,
                    ///supports multiword class,
                    ///does not create duplicate words in class,
                    addClass: function (text, obj) {
                        ctxEl = obj || ctxEl;  //bug fix: if text === '', then
                                               //element is still created to save
                                               //the "chain" of $$ calls
                        if (!text) return; //sugar, saves extra "if"
                        var clss = text.split(/\s+/);
                        if (clss.length > 1) {
                            ////many classes are supplied ...
                            ////processes each of them
                            clss.forEach(function (cls) {
                                $$.addClass(cls, ctxEl);
                            });
                            return;
                        }

                        var at = ctxEl.getAttribute('class'); //className is not for SVG
                        if (!at) {
                            //https://stackoverflow.com/questions/41195397/how-to-assign-a-class-to-an-svg-element
                            ctxEl.setAttribute('class', text); //For SVG
                            return;
                        }
                        var ats = ' ' + at + ' ';
                        var testee = ' ' + text + ' ';
                        if (ats.indexOf(testee) === -1) {
                            //c onsole.log( 'adding=' + text + ' to ' + at);
                            if (at.length > 0 && text) {
                                ////adds spacer betwenn end of class-sentence and addee,
                                ////ASSUMES: multispacer dividors are harmless or none,
                                ////for clear work, must "cleanse" them,
                                at += ' ';
                            }
                            at += text;
                            //c onsole.log( 'result of adding=' + at);
                            //ctxEl.className = at;
                            ctxEl.setAttribute('class', at); //For SVG
                        }
                    },

                    //removes class.
                    removeClass: function (text, obj) {
                        if (!text) return; //sugar, saves extra "if"

                        //c onsole.log( 'removing=' + text );
                        ctxEl = obj || ctxEl;
                        var clss = text.split(/\s+/);
                        if (clss.length > 1) {
                            ////many classes are supplied ...
                            ////processes each of them
                            clss.forEach(function (cls) {
                                $$.removeClass(cls, ctxEl);
                            });
                            return;
                        }

                        var at = ctxEl.getAttribute('class');
                        if (!at) {
                            ////nothing to remove ... leaving the task
                            return;
                        }
                        var ats = ' ' + at + ' ';
                        var testee = ' ' + text + ' ';
                        if (ats.indexOf(testee) > -1) {
                            var re = new RegExp('(?:^|\\s)' + text + '(?:\\s|$)', 'g');
                            //var match = at.match( re );
                            //c onsole.log( 'match=', match );
                            at = at.replace(re, ' ');
                            at = at.replace(/\s+/g, ' ');
                            at = at.replace(/(^\s*)|(\s*$)/g, '');
                            //at = at.replace( /(\s*)/g, '' );
                            //c onsole.log( 'removed=' + at );
                            //ctxEl.className = at;
                            ctxEl.setAttribute('class', at); //For SVG
                        }
                    }
                };

                //:here JavaScript writer can look which additional shortcuts do exist
                //:here we can add more dependent shortcuts
                methods.cls = methods.addClass;
                methods.div = function (obj) { methods.c('div', obj); }; //.creates div
                methods.img = function (obj) { methods.c('img', obj); }; //.creates img
                methods.span = function (obj) { methods.c('span', obj); }; //.creates span
                methods.style = function (obj) { methods.c('style', obj); }; //.creates style

                methods.dc = function (cls, obj) { methods.c('div', obj); methods.addClass(cls); }; //.creates div, sets class
                methods.dict = function (id, cls, to, obj) {
                                methods.c('div', obj);
                                methods.a('id', id);
                                methods.addClass(cls);
                                methods.to(to);
                }; //.creates div, sets id and class, and appends to "to"
                methods.dct = function (cls, to, obj) {
                                methods.dc(cls, obj)
                                methods.to(to);
                }; //.creates div, sets class, and appends to "to"

                ///adds or removes css-class, depending on condition
                methods.toggleClass = function (cls, condition, obj) {
                                    obj = obj || null;
                                    ctxEl = obj || ctxEl;
                                    if (!ctxEl) return;
                                    if (condition) {
                                        methods.addClass(cls);
                                    } else {
                                        methods.removeClass(cls);
                                    }
                };
                var wrap = function () { return ctxEl; };
                Object.keys(methods).forEach(function (key) {
                    var method = methods[key];
                    wrap[key] = function () {
                        var res = method.apply({}, arguments);
                        ///if method is of "process type", then the framework wrap ($$) is returned
                        ///if method is of "give information type", then this information is returned
                        return typeof res === 'undefined' ? wrap : res;
                    };
                });
                return wrap;
            };

            var sample = gen();
            var masterGen = {};
            Object.keys(sample).forEach(function (key) { //todm ... works for functions ? not only for objects?
                masterGen[key] = function () { return gen()[key].apply({}, arguments); };
            });
            return masterGen;
        })();
        // \\// DOM wrap
    }
    //***************************************************************************
// \\// dom manipulation library. ns.$$.
    //***************************************************************************
})();


(function () {
    var ns = window.b$l;


    //=========================================================
    // //\\ configures from URL
    //=========================================================
    ns.url2conf = function (conf) {
        //      if supplied, it overrides internal application conf
        //      format: ...index.html?conf=a.b.c.d=4,a.b.e=5
        var urlPars     = window.location.search || '';
        var urlConfRe   = /(?:&|\\?)conf=([^&]+)/i;
        var urlConf     = urlPars.match(urlConfRe);
        if (urlConf) {
            urlConf = urlConf[1].split(',');
            urlConf.forEach(function (opt) {
                //reserved chars: !#$%&'()*+,/:;=?@[]
                //but no need to escape if char has no reserved purpose
                //https://en.wikipedia.org/wiki/
                //  Percent-encoding#Reserved_characters
                var cc = opt.split('=');
                if (cc[1]) {
                    ////parameter x exists after sign "=" in expression p=x
                    //let user to say "yes" or "no"
                    cc[1] = cc[1] === "yes" ?
                            true : (cc[1] === "no" ? false : cc[1]);
                } else {
                    ////*****************************
                    //// syntax: ...,x~floatValue,...
                    ////*****************************
                    var cc = opt.split('~');
                    if (cc[1]) {
                        ////parameter x exists after sign "~" in expression p~x
                        ////and has float semantic
                        cc[1] = parseFloat(cc[1]);
                    } else {
                        ////parameter x does not exists
                        ////in expressions p=x or p~x,
                        ////this parameter x is ignored
                        return;
                    }
                }
                ns.dots2object(cc[0], cc[1], conf)
            });
        }
        return conf;
    }
    //=========================================================
    // \\// configures from URL
    //=========================================================

    //=========================================================
    // //\\ if pages doesn't have passed in aspect, return default
    //=========================================================
    ns.getAspectId = function (sappId) {
        // todo: return current aspect only for pages that have it
        var aspectId = 'english';
        return aspectId;
    }
    //=========================================================
    // \\// if pages doesn't have passed in aspect, return default
    //=========================================================

    ns.getSubessayIdFromURL = function () {
        var url = window.location.href;
        const match = url.match(/subessayId=([^,&]*)/);
        subessayId = match ? match[1] : 0;
        return subessayId;
    }


    // //\\ helpers
    ///updates properties of object obj from single key-value
    ///pair "name, value"
    ns.dots2object = function (name, value, obj) {
        var tokens	= name.split('.');
        var len		= tokens.length;
        var len1	= len - 1;
        if (len1 < 0) {
            obj[name] = value;
            return obj;
        }
        var prop	= tokens[0];
        for (var ii = 0; ii < len1; ii++) {
            //:: appends objects if missed
            if (!obj[prop] || typeof obj[prop] !== 'object') obj[prop] = {};
            obj = obj[prop];
            prop = tokens[ii + 1];
        }
        obj[prop] = value;
        return obj;
    }


    ///sugar for Object.keys( obj ).forEach ...
    ns.eachprop = function (obj, callBack) {
        var keys = Object.keys(obj);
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
    var paste_non_arrays = ns.paste = function (wall, paper, level) {
        level = level || 0;
        var t = typeof paper;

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

        var isArrayPaper = Array.isArray(paper);
        if (isArrayPaper && !Array.isArray(wall)) {
            ////Paper is array and wall is not. Morthing wall to array but preserve its properties.
            var wall_preserved = wall;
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
        var hasOwn	= Object.prototype.hasOwnProperty;
        for (var p in paper) {
            if (hasOwn.call(paper, p)) { //when works on arrays, then not fails on 'length'? bs "length" is notOwnProperty
                if (p !== 'length') {
                    //paper[ p ];
                        var theValue = paste_non_arrays(wall[p], paper[p], level+1);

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


///global css manager;
///gradually adds and updates global css
///as page loads at landing
///keeping css in one html-style-element;
(function () {
    var DEFAULT_KEY         = 'default-style-tag-class';
    var ns                  = window.b$l;
    var globalCss           = ns.sn('globalCss');
    var nsmethods           = ns.sn('methods');

    //repo is a set of style-apartments handled separately,
    //style-apartment is called "rack",
    var repo                = {};

    //:methods
    globalCss.update               = update;
    globalCss.updateIfKeyDifferent = updateIfKeyDifferent;
    globalCss.replace       = replace;
    globalCss.clearStyleTag = clearStyleTag;

    nsmethods.toCssIdentifier = toCssIdentifier;
    return;


    ///rack is a fully decorated style-tag-unit,
    ///generates rack or returns rack if exists,
    ///rack is an apartment in repo,
    ///input:
    ///         htmlkey - name or rack, css-class-friendly
    function key2rack(htmlkey) {
        htmlkey = htmlkey || DEFAULT_KEY;
        var ret = ns.haz(repo, htmlkey);
        if (!ret) {
            ret = repo[htmlkey] = {
                cssText: '',
                cssDom$: ns.$$
                    .style()
                    .cls(toCssIdentifier(htmlkey))
                    .to(document.head)
                    ,
            };
        }
        return ret;
    }


    ///adds text with changing html-tag
    ///for example:     globalCss.update( cssTxt, 'my-css' )
    function update(moreText, htmlkey) {
        var rack = key2rack(htmlkey);
        if (moreText) { rack.cssText += moreText; }
        rack.cssDom$.html(rack.cssText);
    };
    ///replaces CSS-text in rack and updates it immediately
    function replace(rtext, htmlkey) {
        var rack = key2rack(htmlkey);
        rack.cssText = rtext;
        rack.cssDom$.html(rack.cssText);
    };
    ///updates if htmlkey is not found
    function updateIfKeyDifferent(rtext, htmlkey) {
        htmlkey = htmlkey || DEFAULT_KEY;
        var rack = ns.h(repo, htmlkey);
        if (rack) return;
        var rack = key2rack(htmlkey);
        rack.cssText = rtext;
        rack.cssDom$.html(rack.cssText);
    };
    function clearStyleTag(htmlkey) {
        var rack = key2rack(htmlkey);
        rack.cssDom$.html('\n.dummy-style { .dummy-class : dummy-value; }\n ');
    };


    /**
     * Converts a camelCase identifier to a valid CSS identifier format.
     * Transforms uppercase letters to lowercase with underscore prefix,
     * and converts commas to underscore-dash.
     *
     * @param {string} camelId - A camelCase identifier (e.g., 'ptId', 'A,B')
     * @returns {string} CSS-safe identifier (e.g., 'pt_id', '_a_-_b')
     *
     * @example
     * toCssIdentifier('givenProof') // returns 'given_proof'
     * toCssIdentifier('A') // returns '_a'
     * toCssIdentifier('A,B') // returns '_a_-_b'
     */
    function toCssIdentifier(camelId) {
        return camelId.replace(/([A-Z,])/g,
            (match, key1) => (key1 === ',' ? '_-' : '_' + key1.toLowerCase())
        );
    }
})();


(function () {
    var ns = window.b$l;
    ns.doScrollToHash = doScrollToHash;
    return;


    ///enables this scroll for html-created in late-loaded-scripts
    function doScrollToHash() {
        var hash = window.location.hash;
        if (!hash || hash.length < 2) return;
        var hash = hash.substring(1);
        var search = 'a[name=' + hash + ']';
        //https://stackoverflow.com/questions/265774/programmatically-scroll-to-an-anchor-tag
        var found = document.querySelector(search);
        if (!found) return;
        found.scrollIntoView(true);
    }
})();
