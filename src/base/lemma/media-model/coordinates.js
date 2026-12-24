(function () {
    const {
        sDomF, stdMod, sconf,
    } = window.b$l.apptree({
        ssFExportList: {
            setsZoom,
            modelToMedia,
            mediaToModel,
            modelToUnzoomedMedia,
        },
        sDomFExportList: {
            mediaUnitsPerCssPixel,
            cssToMedia,
            mediaToCss,
        },
    });
    return;


    function setsZoom(svalue,) {
        const sc = sconf;
        sc.mod2inn_scale = sc.originalMod2inn_scale * svalue;
        sc.inn2mod_scale = 1 / sc.mod2inn_scale;
    }
    //==========================================
    // //\\ pos to pos
    //==========================================
    ///transforms model-coordinates to media-coordinates
    function modelToMedia(pos) {
        const m2i = sconf.mod2inn_scale;
        return [
            pos[0] * m2i + sconf.modorInPicX,
            pos[1] * m2i *
                    sconf.MONITOR_Y_FLIP +
                    sconf.modorInPicY,
        ];
    }
    ///transforms media-coordinates to model-coordinates
    function mediaToModel(medpos) {
        const i2m = sconf.inn2mod_scale;
        return [
            (medpos[0]-sconf.modorInPicX) * i2m,
            (medpos[1]-sconf.modorInPicY) * i2m * sconf.MONITOR_Y_FLIP,
        ];
    }
    ///purpose: use for controls independent on model scale and origin
    ///         user controls,
    function modelToUnzoomedMedia(pos,) {
        const m2oi = sconf.originalMod2inn_scale;
        return [
            pos[0] * m2oi + sconf.originX_onPicture,
            pos[1] * m2oi * sconf.MONITOR_Y_FLIP +
                            sconf.originY_onPicture,
        ];
    }
    //==========================================
    // \\// pos to pos
    //==========================================


    //===============================
    // //\\ mediaToCss and inverse
    //===============================
    ///wrong?: converts pos-in-media-scope to
    ///pos-in-dom-scope-related-to-media-dom-offset
    ///right?    .... to-media-parent-dom-offset
    function mediaToCss() {
        const off     = sconf.mediaOffset;
        const medpos  = this.medpos;
        const i2o     = 1/sDomF.mediaUnitsPerCssPixel();
        return [
            medpos[0] * i2o + off[0]

            //adds fake value ...
            //see "todm: patch: generates pars needed possibly for"
            + stdMod.bgImgOffset,

            medpos[1] * i2o + off[1]
        ];
    };

    ///converts dom-pos to media pos
    ///for lemma1, drag_surface = sDomN.medRoot
    function cssToMedia(outparent) { //css2media_converter (with offset)
        const moffset = sconf.mediaOffset;
        const c2m     = sDomF.mediaUnitsPerCssPixel();
        return [
            c2m * (outparent[0] - moffset[0]
                    - stdMod.bgImgOffset //very vital to use
                  ),
            c2m * (outparent[1] - moffset[1])
        ];
    };
    //===============================
    // \\// mediaToCss and inverse
    //===============================

    function mediaUnitsPerCssPixel() { //css2media_scale
        //returns fake scale for landing mode for draggers creation,
        //see "todm: patch: generates pars needed possibly for"
        return sconf.innerMediaWidth / stdMod.bgImgW;
    };
})();
