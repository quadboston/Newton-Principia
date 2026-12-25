// Reads the page's address, and scrolls to the place it names.
(function () {
    const ns = window.b$l;
    //the aspect that links to a page open
    ns.DEFAULT_ASPECT_ID = 'english';
    ns.readsConfigFromUrl = readsConfigFromUrl;
    ns.getSubessayIdFromURL = getSubessayIdFromURL;
    ns.scrollsToHash = scrollsToHash;
    return;


    //Overrides properties of conf with the address's settings, which look like
    //     index.html?conf=sappId=b1sec1lemma2,a.b.c=yes,a.d~0.5
    //After "=" the value is text, except that yes and no mean true and false.
    //After "~" it's a number. Settings without a value are ignored.
    function readsConfigFromUrl(conf) {
        const match = window.location.search.match(/[?&]conf=([^&]+)/i);
        if (!match) return;
        match[1].split(',').forEach(setting => {
            let [path, value] = setting.split('=');
            if (value) {
                value = value === 'yes' ? true : value === 'no' ? false : value;
            } else {
                [path, value] = setting.split('~');
                if (!value) return;
                value = parseFloat(value);
            }
            setsPropertyByPath(conf, path, value);
        });
    }

    //for the path 'a.b.c', sets obj.a.b.c, creating the objects on the way
    //that don't exist
    function setsPropertyByPath(obj, path, value) {
        const names = path.split('.');
        const lastName = names.pop();
        names.forEach(name => {
            if (!obj[name] || typeof obj[name] !== 'object') {
                obj[name] = {};
            }
            obj = obj[name];
        });
        obj[lastName] = value;
    }

    //gets 0 if the address doesn't name a subessay
    function getSubessayIdFromURL() {
        const match = window.location.href.match(/subessayId=([^,&]*)/);
        return match ? match[1] : 0;
    }

    //Scrolls to the anchor named after "#" in the address. The browser can't do
    //it when the anchor is created after the page loads.
    function scrollsToHash() {
        const name = window.location.hash.substring(1);
        if (!name) return;
        document.querySelector(`a[name=${name}]`)?.scrollIntoView(true);
    }
})();
