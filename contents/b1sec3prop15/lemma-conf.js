(function () {
    window.b$l.sn('fapp').lemmaConfig = lemmaConfig;
    return;


    function lemmaConfig() {
        return {
            codesList: [
                { src: 'sconf.js' },
                { src: 'study-model.js' },
                { src: 'media-model.js' },
                { src: 'time-slider.js' },
                { src: 'main-legend.js' },
            ],
            "contents-list": [
                'txt/latin.txt',
                'txt/cohen.txt',
            ],
        };
    }
})();
