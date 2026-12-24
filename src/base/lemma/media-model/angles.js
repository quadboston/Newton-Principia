(function () {
    const {
        ns, $$, sv, haz,
        sconf, ssF, sDomF, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            drawsAngle,
        },
    });
    return;


    function rayAngle(segm) {
        return Math.atan2(segm[1][1] - segm[0][1], segm[1][0] - segm[0][0])
    }


    ///paints angle from "start" to "end" by placing result in the range (-PI,+PI) counting
    ///from start ray
    function drawsAngle({

        //directions of these rays are important
        startRay,         //starting angle ray = [ pivotA, pivotB ]
        endRay,         //ending angle ray = [ pivotC, pivotD ]

        vertex,   //provides angle's vertex === vertex.medpos,
                    //see the usage below at "var pname",
        diameter,
        caption,
        captionRadiusFactor,
    }) {
        const startRayEnds = [  //=[ medposA, medposB ]
            [startRay[0].medpos[0], startRay[0].medpos[1]],
            [startRay[1].medpos[0], startRay[1].medpos[1]],
        ];
        const endRayEnds = [
            [endRay[0].medpos[0], endRay[0].medpos[1]],
            [endRay[1].medpos[0], endRay[1].medpos[1]],
        ];
        const angleStart      = rayAngle(startRayEnds)*sconf.MONITOR_Y_FLIP;
        let angleEnd        = rayAngle(endRayEnds)*sconf.MONITOR_Y_FLIP;

        let angleDelta      = (angleEnd - angleStart + Math.PI*4) % (Math.PI*2);
        if (angleDelta > Math.PI) {
            angleDelta -= Math.PI*2;
        }
        angleEnd = angleStart + angleDelta;
        const pname           = 'rays-angle-' + vertex.pname;
        const angle         = toreg(pname)();
        angle.pname       = pname;
        angle.medpos      = vertex.medpos;
        angle.pcolor      = vertex.pcolor;
        angle.undisplay   = vertex.undisplay;

        return drawsSector({
            angleStart,
            angleEnd,
            diameter,
            captionRadiusFactor,
            topicId: sDomF.toCssIdentifier(vertex.pname),
            fill: angle.pcolor,
            angle: angle,
            caption: caption,
        });
    }


    //angles are in mod xy-system
    //sizes are in medpos xy-sytem
    function drawsSector({
        angleStart,     //aka rg.beta.value
        angleEnd,
        diameter,
        captionRadiusFactor,
        topicId,
        fill,           //color string
        //angle.medpos,   //vertex of an angle: aka rg.B.medpos
        //angle.svgel,    //optional, aka: rg.beta.angleSvg
        angle,
        caption,
    }) {
        ///"manually" created polyline which formes ellipse's sector,
        ///input: ellipse = (x-x0)^2/a^2 + (y-y0)^2/b^2 = 1;
        ///                 or: r = [ a*cos(t+t0) + x0, b*sin(t+t0) + y0 ];

        angleStart = angleStart * sconf.MONITOR_Y_FLIP;
        angleEnd = angleEnd * sconf.MONITOR_Y_FLIP;
        angle.svgel = sv.ellipseSector({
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
            x0: angle.medpos[0],
            y0: angle.medpos[1],
            a: sconf.mod2inn_scale*diameter*0.5,
            b: sconf.mod2inn_scale*diameter*0.5,

            t0: angleStart,
            t1: angleEnd,
            // \\// todm ... mod2inn_scale must be incapsulated in model


            svgel: angle.svgel,
            parent: ns.sapp.stdMod.mmedia,
            fill,
            stroke: 'transparent',
            'stroke-width': 1,
        });

        const svgel$ = angle.svgel$ = haz(angle, 'svgel$') || $$.$(angle.svgel);
        svgel$.cls('tp-' + topicId + ' tofill');
        svgel$.toggleClass('undisplay', ns.haz(angle, 'undisplay'));


        ///draws caption
        if (caption) {
            const fontSize = 20;
            const wwAngle = (angleStart + angleEnd) / 2;

            const lposXSugar = Math.abs(Math.sin(wwAngle)) > 0.7 ? 0.5 : 0;
            const rad = diameter * 0.5 * captionRadiusFactor;
            const lposX = rad * sconf.mod2inn_scale * Math.cos(wwAngle)+angle.medpos[0] +
                        -fontSize * lposXSugar;
            const lposY = rad * sconf.mod2inn_scale * Math.sin(wwAngle)+angle.medpos[1] +
                        -fontSize * 0.2;
            const tpcls = ' tostroke tobold tofill tp-' + topicId;
            angle.pnameLabelsvg = ns.svg.printText({
                text: caption,
                stroke: angle.pcolor,
                "stroke-width": 1,
                svgel: angle.pnameLabelsvg,
                parent: stdMod.mmedia,
                x: lposX.toFixed()+'px',
                y: lposY.toFixed()+'px',
                style: {
                    'font-size': fontSize.toFixed() + 'px',
                    'line-height': '1',
                },
            });
            const pnameLabelsvg$ = angle.pnameLabelsvg$ =
                haz(angle, 'pnameLabelsvg$') || $$.$(angle.pnameLabelsvg);
            pnameLabelsvg$.toggleClass('undisplay', ns.haz(rg[angle.pname], 'undisplay'));
            pnameLabelsvg$.addClass(tpcls);
        }
        return angle;
    }
})();
