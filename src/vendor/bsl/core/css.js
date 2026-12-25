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
