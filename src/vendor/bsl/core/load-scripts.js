// Loads the script files of a lemma.
(function () {
    window.b$l.sn('methods').loadScripts = loadScripts;
    return;


    //Loads the scripts in the list, whose items are { src }, and calls callback,
    //which is optional, after the last one has run.
    function loadScripts(scriptList, callback) {
        let loadedCount = 0;
        scriptList.forEach(({ src }) => {
            const script = document.createElement('script');
            //runs scripts in list order, so a lemma's own scripts can
            //replace the exports of the lemma whose code it reuses
            script.async = false;
            script.onload = () => {
                loadedCount++;
                if (loadedCount === scriptList.length && callback) {
                    callback();
                }
            };
            script.src = src;
            document.head.appendChild(script);
        });
    }
})();
