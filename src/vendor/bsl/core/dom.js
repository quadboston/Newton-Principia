// //\\// Adds ns.$$ - lite weight dom wrap.
(function () {
    const ns = window.b$l;
    addsDomWrap(ns);
    return;


    //***************************************************************************
    // //\\ dom manipulation library. ns.$$.
    //***************************************************************************
    function addsDomWrap(ns) {
        // //\\ helpers
        ns.svgNS = "http://www.w3.org/2000/svg";

        // //\\ DOM wrap
        //      for chains
        //      simple jQuery replacement, which
        //      can coexist with jQuery,
        const $$ = ns.$$ =
        (function () {
            ///syntax sugar to supply object in two forms: wrapped into $$ or naked
            function alt(obj) {
                return (typeof obj === 'function' ? obj() : obj);
            }

            const createsWrap = function () {
                let element = null;
                const methods = {
                    //.wraps flat-dom-object-into-platform
                    wrap: function (obj)                 { element = obj                                            },

                    children: function (callback, obj) {
                       element = obj || element;
                       if (!(element && element.children)) return;
                       [].forEach.call(element.children, function (child, ix) {
                           if (child && child.style.display !== 'none') {
                               callback(child, ix);
                           }
                       });
                    },

                    create: function (type)                { element =                document.createElement(type); },

                    // //\\ information providers
                    box: function (obj)                 { obj = obj || null;
                                                              element = obj || element;
                                                              return element && element.getBoundingClientRect();
                                                            },
                    getHtml: function (obj)               { obj = obj || null;
                                                              element = obj || element;
                                                              return element && element.innerHTML;
                                                            },
                    // \\// information providers

                    svg: function ()                      { element =                document.createElementNS(ns.svgNS, 'svg'); },
                    createSvg: function (type)                { element =                document.createElementNS(ns.svgNS, type); },
                    attr: function (attr, text, obj)     { element = obj || element;  element.setAttribute(attr, text); },

                    //https://developer.mozilla.org/en-US/docs/Web/SVG/Namespaces_Crash_Course#Scripting_in_namespaced_XML
                    //for consistency ...(null, ... whys is this "consistency" ... ? the must be a cowpath ...
                    //https://stackoverflow.com/questions/35057909/difference-between-setattribute-and-setattributensnull
                    //it seems does not matter at all how to write setAttribute: as setAttribute or setAttributeNS:
                    aNS: function (attr, text, obj)     { element = obj || element;  element.setAttributeNS(null, attr, text); },

                    to: function (to, obj)             { element = obj || element;  alt(to).appendChild(element); },

                    //API: append takes an array of racks or single rack:
                    //     rack is a wrapped element or raw DOM element
                    append: function (ch, obj)             { element = obj || element;
                                                              //.encourages syntax for alternatively empty list of children
                                                              //.$$.append( obj ? ... : ... )
                                                              if (!ch) return;

                                                              if (Array.isArray(ch)) {
                                                                ///if array, then adds children in sequence
                                                                ch.forEach(function (child) {
                                                                    child && element.appendChild(alt(child));
                                                                });
                                                              } else {
                                                                element.appendChild(alt(ch));
                                                              }
                                                            },
                    on: function (type, callback, obj) { element = obj || element;  element.addEventListener(type, callback); },
                    css: function (name, value, obj)    { element = obj || element;  element.style[name] = value; },
                    cssText: function (value, obj)          { element = obj || element;  element.style.cssText = value; },
                    html: function (html, obj)           { element = obj || element;  element.innerHTML = html; },


                    ///adds class,
                    ///supports multiword class,
                    ///does not create duplicate words in class,
                    addClass: function (text, obj) {
                        element = obj || element;  //bug fix: if text === '', then
                                               //element is still created to save
                                               //the "chain" of $$ calls
                        if (!text) return; //sugar, saves extra "if"
                        const clss = text.split(/\s+/);
                        if (clss.length > 1) {
                            ////many classes are supplied ...
                            ////processes each of them
                            clss.forEach(function (cls) {
                                $$.addClass(cls, element);
                            });
                            return;
                        }

                        let at = element.getAttribute('class'); //className is not for SVG
                        if (!at) {
                            //https://stackoverflow.com/questions/41195397/how-to-assign-a-class-to-an-svg-element
                            element.setAttribute('class', text); //For SVG
                            return;
                        }
                        const ats = ' ' + at + ' ';
                        const testee = ' ' + text + ' ';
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
                            //element.className = at;
                            element.setAttribute('class', at); //For SVG
                        }
                    },

                    //removes class.
                    removeClass: function (text, obj) {
                        if (!text) return; //sugar, saves extra "if"

                        //c onsole.log( 'removing=' + text );
                        element = obj || element;
                        const clss = text.split(/\s+/);
                        if (clss.length > 1) {
                            ////many classes are supplied ...
                            ////processes each of them
                            clss.forEach(function (cls) {
                                $$.removeClass(cls, element);
                            });
                            return;
                        }

                        let at = element.getAttribute('class');
                        if (!at) {
                            ////nothing to remove ... leaving the task
                            return;
                        }
                        const ats = ' ' + at + ' ';
                        const testee = ' ' + text + ' ';
                        if (ats.indexOf(testee) > -1) {
                            const re = new RegExp('(?:^|\\s)' + text + '(?:\\s|$)', 'g');
                            //var match = at.match( re );
                            //c onsole.log( 'match=', match );
                            at = at.replace(re, ' ');
                            at = at.replace(/\s+/g, ' ');
                            at = at.replace(/(^\s*)|(\s*$)/g, '');
                            //at = at.replace( /(\s*)/g, '' );
                            //c onsole.log( 'removed=' + at );
                            //element.className = at;
                            element.setAttribute('class', at); //For SVG
                        }
                    }
                };

                //:here JavaScript writer can look which additional shortcuts do exist
                //:here we can add more dependent shortcuts
                methods.div = function (obj) { methods.create('div', obj); }; //.creates div
                methods.img = function (obj) { methods.create('img', obj); }; //.creates img
                methods.span = function (obj) { methods.create('span', obj); }; //.creates span
                methods.style = function (obj) { methods.create('style', obj); }; //.creates style

                methods.dc = function (cls, obj) { methods.create('div', obj); methods.addClass(cls); }; //.creates div, sets class
                methods.dict = function (id, cls, to, obj) {
                                methods.create('div', obj);
                                methods.attr('id', id);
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
                                    element = obj || element;
                                    if (!element) return;
                                    if (condition) {
                                        methods.addClass(cls);
                                    } else {
                                        methods.removeClass(cls);
                                    }
                };
                const wrap = function () { return element; };
                Object.keys(methods).forEach(function (key) {
                    const method = methods[key];
                    wrap[key] = function () {
                        const res = method.apply({}, arguments);
                        ///if method is of "process type", then the framework wrap ($$) is returned
                        ///if method is of "give information type", then this information is returned
                        return typeof res === 'undefined' ? wrap : res;
                    };
                });
                return wrap;
            };

            const sample = createsWrap();
            const entryMethods = {};
            Object.keys(sample).forEach(function (key) { //todm ... works for functions ? not only for objects?
                entryMethods[key] = function () { return createsWrap()[key].apply({}, arguments); };
            });
            return entryMethods;
        })();
        // \\// DOM wrap
    }
    //***************************************************************************
// \\// dom manipulation library. ns.$$.
    //***************************************************************************
})();
