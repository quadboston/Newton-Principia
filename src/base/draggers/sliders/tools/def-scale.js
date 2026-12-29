(function () {
    var {
        haz,
        ssF, rg, toreg,
    } = window.b$l.apptree({
        ssFExportList: {
            createSliderPlaceholder_media_scale,
        },
    });
    return;


    ///----------------------------------------
    /// creates slider only once per
    /// app model creation;
    ///----------------------------------------
    function createSliderPlaceholder_media_scale() {
        var magnit = 'media_scale';
        var media_scale_value = haz(rg[magnit], 'value') || 1;
        toreg(magnit)('value', media_scale_value);

        ssF.sliderTemplate({
            magnit,
            sliderCaption: 'scale',
            cssClsKey: ' ' + magnit,
            max_magnit: 100,
            min_magnit: 0.2,
            SUGGESTED_COLOR: "#999999",
            magnitude2app,
        });
    }

    function magnitude2app(magnit_api, newValue,) {
        magnit_api.value = newValue;
        ssF.setsZoom(magnit_api.value,);
    }
})();
