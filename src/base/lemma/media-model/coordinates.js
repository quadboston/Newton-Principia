// Conversions between the three coordinate systems a diagram uses:
//
//   model  the lemma's own units, with y pointing up; a point's `pos`
//   media  the svg's viewBox units, with y pointing down; a point's `medpos`
//   css    css pixels from the corner of the diagram's part of the page
//
// Zooming and panning change the conversion between model and media.
//
// Names in sconf shorten "model" to "mod" and "media" to "inn":
//   mod2inn_scale             media units per model unit
//   inn2mod_scale             its inverse
//   modorInPicX, modorInPicY  media position of the model's origin
//   MONITOR_Y_FLIP            -1, turns y upside down
// originalMod2inn_scale, originX_onPicture and originY_onPicture hold the
// scale and the origin from before the user zooms or pans.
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


    // zoom: 1 is the diagram's original size, 2 is twice as large
    function setsZoom(zoom) {
        sconf.mod2inn_scale = sconf.originalMod2inn_scale * zoom;
        sconf.inn2mod_scale = 1 / sconf.mod2inn_scale;
    }


    //==========================================
    // //\\ model and media
    //==========================================
    function modelToMedia(pos) {
        const scale = sconf.mod2inn_scale;
        return [
            pos[0] * scale + sconf.modorInPicX,
            pos[1] * scale * sconf.MONITOR_Y_FLIP + sconf.modorInPicY,
        ];
    }

    function mediaToModel(medpos) {
        const scale = sconf.inn2mod_scale;
        return [
            (medpos[0] - sconf.modorInPicX) * scale,
            (medpos[1] - sconf.modorInPicY) * scale * sconf.MONITOR_Y_FLIP,
        ];
    }

    // for sliders and other controls, which stay in place
    // when the user zooms or pans the diagram
    function modelToUnzoomedMedia(pos) {
        const scale = sconf.originalMod2inn_scale;
        return [
            pos[0] * scale + sconf.originX_onPicture,
            pos[1] * scale * sconf.MONITOR_Y_FLIP + sconf.originY_onPicture,
        ];
    }
    //==========================================
    // \\// model and media
    //==========================================


    //==========================================
    // //\\ media and css
    //      stdMod.bgImgOffset is the empty space to the left of the
    //      picture area, in css pixels; see page-layout.js
    //==========================================
    function mediaUnitsPerCssPixel() {
        return sconf.innerMediaWidth / stdMod.bgImgW;
    }

    function cssToMedia(cssPos) {
        const scale = mediaUnitsPerCssPixel();
        const offset = sconf.mediaOffset;
        return [
            (cssPos[0] - offset[0] - stdMod.bgImgOffset) * scale,
            (cssPos[1] - offset[1]) * scale,
        ];
    }

    // a method of a point: converts this.medpos
    function mediaToCss() {
        const scale = 1 / mediaUnitsPerCssPixel();
        const offset = sconf.mediaOffset;
        return [
            this.medpos[0] * scale + offset[0] + stdMod.bgImgOffset,
            this.medpos[1] * scale + offset[1],
        ];
    }
    //==========================================
    // \\// media and css
    //==========================================
})();
