(function () {
    window.b$l.apptree({}).fapp.lemmaConfig = lemmaConfig;
    return;


    function lemmaConfig() {
        var sm = '../js/'; //study model path
        return {
            codesList: [
                { src: sm + 'sconf.js' },
                { src: sm + 'force-curve.js' },
                { src: sm + 'init-model-parameters.js' },
                { src: sm + 'model-upcreate.js' },
                { src: sm + 'completes-sliders-creation.js' },
                { src: sm + 'media-upcreate.js' },
                { src: sm + 'amode8captures.js' },
                { src: sm + 'quadr-lib.js' },
            ],
            "contents-list": [
                'txt/latin.txt',
                'txt/cohen.txt',
            ],
            //optional additional reference html
            referencesForAllLemmaEssays: '',
        };
    }
})();
