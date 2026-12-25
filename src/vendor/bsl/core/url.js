// //\\// Reads the page's address.
(function () {
    var ns = window.b$l;
    ns.doScrollToHash = doScrollToHash;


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
