///global css manager;
///gradually adds and updates global css
///as page loads at landing
///keeping css in one html-style-element;
(function () {
    const DEFAULT_KEY         = 'default-style-tag-class';
    const ns                  = window.b$l;
    const globalCss           = ns.sn('globalCss');
    const nsmethods           = ns.sn('methods');

    //repo is a set of style-apartments handled separately,
    //style-apartment is called "rack",
    const styleTags           = {};

    //:methods
    globalCss.add           = add;
    globalCss.addOnce       = addOnce;
    globalCss.replace       = replace;
    globalCss.clearStyleTag = clearStyleTag;

    nsmethods.toCssIdentifier = toCssIdentifier;
    return;


    ///rack is a fully decorated style-tag-unit,
    ///generates rack or returns rack if exists,
    ///rack is an apartment in styleTags,
    ///input:
    ///         styleName - name or rack, css-class-friendly
    function getsStyleTag(styleName) {
        styleName = styleName || DEFAULT_KEY;
        let ret = ns.haz(styleTags, styleName);
        if (!ret) {
            ret = styleTags[styleName] = {
                cssText: '',
                cssDom$: ns.$$
                    .style()
                    .addClass(toCssIdentifier(styleName))
                    .to(document.head)
                    ,
            };
        }
        return ret;
    }


    ///adds text with changing html-tag
    ///for example:     globalCss.add( cssTxt, 'my-css' )
    function add(moreText, styleName) {
        const styleTag = getsStyleTag(styleName);
        if (moreText) { styleTag.cssText += moreText; }
        styleTag.cssDom$.html(styleTag.cssText);
    };
    ///replaces CSS-text in the style tag and updates it immediately
    function replace(cssText, styleName) {
        const styleTag = getsStyleTag(styleName);
        styleTag.cssText = cssText;
        styleTag.cssDom$.html(styleTag.cssText);
    };
    ///adds text if styleName is not found
    function addOnce(cssText, styleName) {
        styleName = styleName || DEFAULT_KEY;
        if (ns.has(styleTags, styleName)) return;
        const styleTag = getsStyleTag(styleName);
        styleTag.cssText = cssText;
        styleTag.cssDom$.html(styleTag.cssText);
    };
    function clearStyleTag(styleName) {
        const styleTag = getsStyleTag(styleName);
        styleTag.cssDom$.html('\n.dummy-style { .dummy-class : dummy-value; }\n ');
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
