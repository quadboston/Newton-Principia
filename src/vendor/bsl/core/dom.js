// Adds ns.$$, a small jQuery-like wrapper for HTML and SVG elements:
//
//     const note$ = $$.create('div').addClass('note').html('Hi').to(parent$);
//
// A chain starts by creating or wrapping an element. Its methods return the
// chain, except for those that get information. Calling the chain itself, as in
// note$(), gets the element. Names of variables that hold a chain end with "$".
(function () {
    const ns = window.b$l;
    ns.svgNS = 'http://www.w3.org/2000/svg';
    ns.$$ = {
        create: tag => wrap(document.createElement(tag)),
        createSvg: tag => wrap(document.createElementNS(ns.svgNS, tag)),
        wrap,
    };
    return;


    function wrap(element) {
        const chain = () => element;
        return Object.assign(chain, {
            //puts the element into parent, which is an element or a chain
            to(parent) {
                getsElement(parent).appendChild(element);
                return chain;
            },
            //adds one child or an array of them, each an element or a chain;
            //empty values are skipped
            append(children) {
                [children].flat().filter(Boolean).forEach(child => {
                    element.appendChild(getsElement(child));
                });
                return chain;
            },
            html(html) {
                element.innerHTML = html;
                return chain;
            },
            attr(name, value) {
                element.setAttribute(name, value);
                return chain;
            },
            css(name, value) {
                element.style[name] = value;
                return chain;
            },
            cssText(text) {
                element.style.cssText = text;
                return chain;
            },
            //adds one or more classes, separated by spaces
            addClass(classes) {
                element.classList.add(...splitsClasses(classes));
                return chain;
            },
            removeClass(classes) {
                element.classList.remove(...splitsClasses(classes));
                return chain;
            },
            //adds the classes if isOn is truthy, else removes them
            toggleClass(classes, isOn) {
                return isOn ? chain.addClass(classes) : chain.removeClass(classes);
            },
            on(eventName, listener) {
                element.addEventListener(eventName, listener);
                return chain;
            },
            //calls callback(child, index) for each child that isn't hidden by
            //its own style attribute
            children(callback) {
                [...element.children].forEach((child, index) => {
                    if (child.style.display !== 'none') {
                        callback(child, index);
                    }
                });
                return chain;
            },

            //:these get information
            getHtml: () => element.innerHTML,
            box: () => element.getBoundingClientRect(),
        });
    }

    function getsElement(elementOrChain) {
        return typeof elementOrChain === 'function' ? elementOrChain() : elementOrChain;
    }

    function splitsClasses(classes) {
        return (classes || '').split(/\s+/).filter(Boolean);
    }
})();
