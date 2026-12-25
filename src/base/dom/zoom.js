//Zooms the diagram with the mouse wheel, or with two fingers on a touch
//screen. The point under the mouse, or between the fingers, stays in place.
(function () {
    const {
        sconf,
        stdMod,
        rg,
        ssF,
        sDomF,
    } = window.b$l.apptree({
    });
    const WHEEL_SPEED = 0.001;
    const PINCH_SPEED = 0.015;
    sDomF.setupZoom = setupZoom;
    return;


    function setupZoom(svgScene$) {
        svgScene$.on('wheel', event => {
            keepEventForZoom(event);
            zoom(event.deltaY * WHEEL_SPEED, pointInDiagram(event));
        });

        let startDistance, center;
        svgScene$.on('touchstart', ({ touches }) => {
            if (touches.length !== 2) return;
            startDistance = distance(touches);
            center = pointInDiagram({
                clientX: (touches[0].clientX + touches[1].clientX) / 2,
                clientY: (touches[0].clientY + touches[1].clientY) / 2,
            });
        });
        svgScene$.on('touchmove', event => {
            if (event.touches.length !== 2) return;
            keepEventForZoom(event);
            zoom(Math.log(distance(event.touches) / startDistance) * PINCH_SPEED, center);
        });
    }

    //keeps the event from scrolling the page and from dragging points
    function keepEventForZoom(event) {
        event.preventDefault();
        event.stopImmediatePropagation();
    }

    function distance([a, b]) {
        return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
    }

    //converts a place in the window to the units of the diagram
    function pointInDiagram({ clientX, clientY }) {
        const point = stdMod.svgScene.createSVGPoint();
        point.x = clientX;
        point.y = clientY;
        return point.matrixTransform(stdMod.svgScene.getScreenCTM().inverse());
    }


    //"logOfRatio" is the natural logarithm of new scale / old scale
    function zoom(logOfRatio, center) {
        sDomF.hideBookPicture();

        const { media_scale } = rg;
        const oldScale = media_scale.value;
        const newScale = Math.exp(Math.log(oldScale) + logOfRatio);
        //false if the new scale is beyond the limits
        if (!media_scale.value2validate2pos(newScale)) return;

        media_scale.value = newScale;
        ssF.setsZoom(newScale);
        media_scale.modPos_2_GUI();
        panToKeepInPlace(center, newScale / oldScale);
        stdMod.model8media_upcreate();
    }

    //moves the model's origin so the point "center" stays where it is
    function panToKeepInPlace(center, ratio) {
        sconf.modorInPicX += (1 - ratio) * (center.x - sconf.modorInPicX);
        sconf.modorInPicY += (1 - ratio) * (center.y - sconf.modorInPicY);

        //the next drag of the diagram starts from here
        rg['diagram-panner'].achieved.achieved = [
            sconf.modorInPicX,
            sconf.modorInPicY,
        ];
    }
})();
