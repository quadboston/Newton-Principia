// Adds globalCss, which manages the style tags that the app creates in the
// page's head. Each style tag has a name. CSS added without a name goes to a
// common style tag.
(function () {
    const ns = window.b$l;
    const DEFAULT_NAME = 'default-style-tag-class';
    //by name; an item is { text, element$ }
    const styleTags = {};

    Object.assign(ns.sn('globalCss'), { add, addOnce, replace, disable, enable });
    ns.sn('methods').toCssIdentifier = toCssIdentifier;
    return;


    //gets the style tag, after creating it if it doesn't exist
    function getsStyleTag(name) {
        if (!ns.has(styleTags, name)) {
            styleTags[name] = {
                text: '',
                element$: ns.$$.create('style')
                    .addClass(toCssIdentifier(name))
                    .to(document.head),
            };
        }
        return styleTags[name];
    }

    //adds CSS after the CSS that the style tag already has
    function add(text, name = DEFAULT_NAME) {
        replace(getsStyleTag(name).text + text, name);
    }

    //adds CSS unless the style tag already exists
    function addOnce(text, name) {
        if (!ns.has(styleTags, name)) {
            replace(text, name);
        }
    }

    function replace(text, name) {
        getsStyleTag(name).text = text;
        enable(name);
    }

    //stops the style tag's CSS from having an effect, until it's enabled
    function disable(name) {
        getsStyleTag(name).element$.html('');
    }

    function enable(name) {
        const { text, element$ } = getsStyleTag(name);
        element$.html(text);
    }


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
        return camelId
            .replace(/,/g, '_-')
            .replace(/[A-Z]/g, letter => '_' + letter.toLowerCase());
    }
})();
