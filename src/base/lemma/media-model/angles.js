(function () {
    const {
        ns, $$, sv, haz,
        sconf, ssF, sDomF, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            drawAngleFrom_rayAB2rayCD_at_medpos,
        },
    });
    return;


    function segmentAngle(segm) {
        return Math.atan2(segm[1][1] - segm[0][1], segm[1][0] - segm[0][0])
    }


    ///paints angle from "start" to "end" by placing result in the range (-PI,+PI) counting
    ///from start ray
    function drawAngleFrom_rayAB2rayCD_at_medpos({

        //directions of these rays are important
        AB,         //starting angle ray = [ pivotA, pivotB ]
        CD,         //ending angle ray = [ pivotC, pivotD ]

        rgSample,   //provides angle's vertex === rgSample.medpos,
                    //see the usage below at "var pname",
        ANGLE_SIZE,
        caption,
        captionRadiusIncrease,
    }) {
        const medPosPivotsAB = [  //=[ medposA, medposB ]
            [AB[0].medpos[0], AB[0].medpos[1]],
            [AB[1].medpos[0], AB[1].medpos[1]],
        ];
        const medPosPivotsCD = [
            [CD[0].medpos[0], CD[0].medpos[1]],
            [CD[1].medpos[0], CD[1].medpos[1]],
        ];
        const angleStart      = segmentAngle(medPosPivotsAB)*sconf.MONITOR_Y_FLIP;
        let angleEnd        = segmentAngle(medPosPivotsCD)*sconf.MONITOR_Y_FLIP;

        let angleDelta      = (angleEnd - angleStart + Math.PI*4) % (Math.PI*2);
        if (angleDelta > Math.PI) {
            angleDelta -= Math.PI*2;
        }
        angleEnd = angleStart + angleDelta;
        const pname           = 'rays-angle-' + rgSample.pname;
        const rgAngle         = toreg(pname)();
        rgAngle.pname       = pname;
        rgAngle.medpos      = rgSample.medpos;
        rgAngle.pcolor      = rgSample.pcolor;
        rgAngle.undisplay   = rgSample.undisplay;

        return drawAngle({
            angleStart,
            angleEnd,
            ANGLE_SIZE,
            captionRadiusIncrease,
            tpClassName: sDomF.toCssIdentifier(rgSample.pname),
            fill: rgAngle.pcolor,
            rgX: rgAngle,
            caption: caption,
        });
    }


    //angles are in mod xy-system
    //sizes are in medpos xy-sytem
    function drawAngle({
        angleStart,     //aka rg.beta.value
        angleEnd,
        ANGLE_SIZE,
        captionRadiusIncrease,
        tpClassName,
        fill,           //color string
        //rgX.medpos,   //vertex of an angle: aka rg.B.medpos
        //rgX.svgel,    //optional, aka: rg.beta.angleSvg
        rgX,
        caption,
    }) {
        ///"manually" created polyline which formes ellipse's sector,
        ///input: ellipse = (x-x0)^2/a^2 + (y-y0)^2/b^2 = 1;
        ///                 or: r = [ a*cos(t+t0) + x0, b*sin(t+t0) + y0 ];

        angleStart = angleStart * sconf.MONITOR_Y_FLIP;
        angleEnd = angleEnd * sconf.MONITOR_Y_FLIP;
        rgX.svgel = sv.ellipseSector({
            //// signature
            //// var { stepsCount, a, b, x0, y0,
            ////        rotationRads - apparently rotation fig. as whole
            //// ,t0, t1 } = arg;
            //// see: mat.pointOnEllipse
            stepsCount: 20, //todm: too granular .. fix but don't make slow


            // //\\ todm ... mod2inn_scale must be incapsulated in model
            //instead we are converting from model to media manually here
            //it is very annoying to always remember to
            //make a correction with MONITOR_Y_FLIP ...
            //todm ... do a better programming
            x0: rgX.medpos[0],
            y0: rgX.medpos[1],
            a: sconf.mod2inn_scale*ANGLE_SIZE*0.5,
            b: sconf.mod2inn_scale*ANGLE_SIZE*0.5,

            t0: angleStart,
            t1: angleEnd,
            // \\// todm ... mod2inn_scale must be incapsulated in model


            svgel: rgX.svgel,
            parent: ns.sapp.stdMod.mmedia,
            fill,
            stroke: 'transparent',
            'stroke-width': 1,
        });

        const svgel$ = rgX.svgel$ = haz(rgX, 'svgel$') || $$.$(rgX.svgel);
        svgel$.cls('tp-' + tpClassName + ' tofill');
        svgel$.toggleClass('undisplay', ns.haz(rgX, 'undisplay'));


        ///draws caption
        if (caption) {
            const fontSize = 20;
            const wwAngle = (angleStart + angleEnd) / 2;

            const lposXSugar = Math.abs(Math.sin(wwAngle)) > 0.7 ? 0.5 : 0;
            const rad = ANGLE_SIZE * 0.5 * captionRadiusIncrease;
            const lposX = rad * sconf.mod2inn_scale * Math.cos(wwAngle)+rgX.medpos[0] +
                        -fontSize * lposXSugar;
            const lposY = rad * sconf.mod2inn_scale * Math.sin(wwAngle)+rgX.medpos[1] +
                        -fontSize * 0.2;
            const tpcls = ' tostroke tobold tofill tp-' + tpClassName;
            rgX.pnameLabelsvg = ns.svg.printText({
                text: caption,
                stroke: rgX.pcolor,
                "stroke-width": 1,
                svgel: rgX.pnameLabelsvg,
                parent: stdMod.mmedia,
                x: lposX.toFixed()+'px',
                y: lposY.toFixed()+'px',
                style: {
                    'font-size': fontSize.toFixed() + 'px',
                    'line-height': '1',
                },
            });
            const pnameLabelsvg$ = rgX.pnameLabelsvg$ =
                haz(rgX, 'pnameLabelsvg$') || $$.$(rgX.pnameLabelsvg);
            pnameLabelsvg$.toggleClass('undisplay', ns.haz(rg[rgX.pname], 'undisplay'));
            pnameLabelsvg$.addClass(tpcls);
        }
        return rgX;
    }
})();
