(function () {
    var {
        ssF, sconf, nspaste,
        sDomF, rg
    } = window.b$l.apptree({
        setModule,
    });
    return;


    function setModule() {
        sDomF.creates_diagramPanner_in_rgX8dragWrapGenList =
            creates_diagramPanner_in_rgX8dragWrapGenList;
        sDomF.resetModelPos = resetModelPos;
    }


    //===================================================
    //interface for diagram-panner
    //===================================================
    function creates_diagramPanner_in_rgX8dragWrapGenList() {
        var pname = 'diagram-panner';
        var pos = [-11111, -11111]; //fake
        var rgX = sDomF.params__2__rgX8dragwrap_gen_list({
            pname,
            pos,
            acceptPos: () => true,
            orientation: 'rotate',
            nospinner: true,
        });
        rgX.achieved = {
            achieved: [
                sconf.modorInPicX,
                sconf.modorInPicY,
            ]
        };

        rgX.diagramPanner  = true;
        rgX.undisplay   = true;
        rgX.unfound     = true;
        rgX.pcolor      = 'transparent';

        ssF.drawsPoint(
            'diagram-panner',
            {
                'fill': 'transparent',
                'stroke': 'transparent',
                'stroke-width': 3,
                r: 6,
            },
        );
    }


    // reset model back to its original [x,y] position
    function resetModelPos() {
        nspaste(rg["diagram-panner"].achieved,
            {
                "achieved": [
                    sconf.originX_onPicture,
                    sconf.originY_onPicture,
                ]
            }
        );
        var ach = rg["diagram-panner"].achieved.achieved;
        sconf.modorInPicX = ach[0];
        sconf.modorInPicY = ach[1];
    }
})();
