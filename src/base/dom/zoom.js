(function () {
    const {
        sconf,
        fmethods,
        stdMod,
        rg,
        ssF,
        sDomF,
    } = window.b$l.apptree({
    });
    fmethods.attachWeelToDomEl = attachWeelToDomEl;
    return;


    function attachWeelToDomEl(domel$,) {
        // mouse wheel to zoom
        const WHEEL_SCALE_FOR_SCROLL_MODE = 0.001;
        domel$.on('wheel', wheelHandler);

        function wheelHandler(ev) {
            stopAftershocks(ev);
            sDomF.detected_user_interaction_effect(!'not-moved');

            const oldScale = rg.media_scale.value;

            const newScale =
                Math.exp(
                    Math.log(oldScale) +
                    ev.deltaY * WHEEL_SCALE_FOR_SCROLL_MODE
                );

            const validated = rg.media_scale.value2validate2pos(newScale);
            if (!validated) return;

            rg.media_scale.value = newScale;
            ssF.setsZoom(newScale); // resets applic. state to new scale
            rg.media_scale.modPos_2_GUI();

            const svgEl = document.querySelector('svg');
            const pt = svgEl.createSVGPoint();
            pt.x = ev.clientX;
            pt.y = ev.clientY;
            const ctm = svgEl.getScreenCTM();
            let mousePicX, mousePicY;
            if (!ctm) {
                // fallback to bounding rect if CTM not available
                const rect = svgEl.getBoundingClientRect();
                mousePicX = ev.clientX - rect.left;
                mousePicY = ev.clientY - rect.top;
            } else {
                const svgP = pt.matrixTransform(ctm.inverse());
                mousePicX = svgP.x;
                mousePicY = svgP.y;
            }

            pansToKeepZoomCenter(oldScale, newScale, mousePicX, mousePicY);
            stdMod.model8media_upcreate();
        };

        // pinch to zoom
        let startDist = 0;
        let pinchCenterPicX, pinchCenterPicY;
        const PINCH_SCALE_FACTOR = 0.015;
        domel$.on('touchstart', pinchStart);
        domel$.on('touchmove', pinchZoom);
        domel$.on('touchend', pinchEnd);

        function getDistance(t1, t2) {
            return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        }

        function pinchStart(e) {
            if (e.touches.length !== 2) return;

            const [t1, t2] = e.touches;
            startDist = getDistance(t1, t2);

            // midpoint in screen coords
            const midX = (t1.clientX + t2.clientX) / 2;
            const midY = (t1.clientY + t2.clientY) / 2;

            // convert midpoint to SVG coords at touch start
            const svgEl = document.querySelector('svg');
            const pt = svgEl.createSVGPoint();
            pt.x = midX;
            pt.y = midY;

            const ctm = svgEl.getScreenCTM();

            if (!ctm) {
                const rect = svgEl.getBoundingClientRect();
                pinchCenterPicX = midX - rect.left;
                pinchCenterPicY = midY - rect.top;
            } else {
                const svgP = pt.matrixTransform(ctm.inverse());
                pinchCenterPicX = svgP.x;
                pinchCenterPicY = svgP.y;
            }
        }

        function pinchZoom(e) {
            if (e.touches.length !== 2) return;

            e.preventDefault();
            stopAftershocks(e);
            sDomF.detected_user_interaction_effect(!'not-moved');

            const [t1, t2] = e.touches;
            const oldScale = rg.media_scale.value;

            // compute scale delta
            const dist = getDistance(t1, t2);
            const ratio = dist / startDist;
            const deltaLog = Math.log(ratio) * PINCH_SCALE_FACTOR;

            const newScale = Math.exp(Math.log(oldScale) + deltaLog);

            const validated = rg.media_scale.value2validate2pos(newScale);
            if (!validated) return;

            // apply scale same as wheelHandler
            rg.media_scale.value = newScale;
            ssF.setsZoom(newScale);
            rg.media_scale.modPos_2_GUI();

            // use the original midpoint as zoom center
            pansToKeepZoomCenter(oldScale, newScale, pinchCenterPicX, pinchCenterPicY);

            stdMod.model8media_upcreate();
        }

        function pinchEnd(e) {
            if (e.touches.length < 2) {
                startDist = 0;
            }
        }

        // moves model so zoom is around mouse
        function pansToKeepZoomCenter(oldScale, newScale, mousePicX, mousePicY) {
            const originX = sconf.modorInPicX;
            const originY = sconf.modorInPicY;

            const r = newScale / oldScale;

            // vector from model origin to mouse in picture coords
            const dx = mousePicX - originX;
            const dy = mousePicY - originY;

            // compute dragMove so the model point under the mouse stays fixed
            const dragMoveX = (1 - r) * dx;
            const dragMoveY = (1 - r) * dy;

            sconf.modorInPicX += dragMoveX;
            sconf.modorInPicY += dragMoveY;

            // necessary so drag to move starts at correct position
            rg["diagram-panner"].achieved.achieved = [
                sconf.modorInPicX,
                sconf.modorInPicY
            ];
        }

        function stopAftershocks(ev) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
        };
    }
})();
