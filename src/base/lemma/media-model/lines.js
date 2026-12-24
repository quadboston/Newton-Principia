(function () {
    const {
        ns, $$, sv, han, haz, has, mat,
        sconf, ssF, sDomF, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            pivots_2_svgLineInRg,
            str2line,
        },
    });
    return;


    //==============================================
    // //\\ creates svg-line or updates it if exists
    //==============================================
    ///
    ///API
    /// Returns: line with line.svgel,
    /// Sets:
    ///     line.svgel).cls( cssClass + 'tp-' + tpclass
    ///     line.svgel
    /// Input:
    ///     required:
    ///         pName - kname of line in rg,
    ///         pivots - as in args or in rg[ pName ], specifically:
    ///                     pivots[0].medpos, pv1.medpos
    ///
    ///     optional:
    ///         line as toreg( pName )
    ///         lineAttr.stroke
    ///         lineAttr[ 'stroke-width' ]
    ///         lineAttr.cssClass
    ///         lineAttr.tpclass
    ///
    ///     used external:
    ///         sconf.thickness
    ///
    /// Output: adds pivots-media-positions to line
    function pivots_2_svgLineInRg(pName, pivots, lineAttr) {
        lineAttr        = lineAttr || {};
        const line        = toreg(pName)();
        pivots          = pivots || haz(line, 'pivots');
        const vectorTipIx = haz(line, 'vectorTipIx');
        if (has(line, 'stroke-width')) {
            line.finalStrokeWidth = line['stroke-width'];
        } else {
        const strokeWidth = han(lineAttr, 'stroke-width', 1);
        line.finalStrokeWidth = strokeWidth * (sconf.thickness || 1);
        }
        const pv0 = pivots[0];
        const pv1 = pivots[1];
        if (haz(pv0, 'unscalable')) {
            pv0.medpos = ssF.mod2inn_original(pv0.pos);
        } else if (!has(pv0, 'medpos')) {
            pv0.medpos = ssF.mod2inn(pv0.pos);
        }
        if (haz(pv1, 'unscalable')) {
            pv1.medpos = ssF.mod2inn_original(pv1.pos);
        } else if (!has(pv1, 'medpos')) {
            pv1.medpos = ssF.mod2inn(pv1.pos);
        }
        const pivotsMedPos = [pv0.medpos, pv1.medpos];

        ///this property helps to optimize svg painting
        const dressed = haz(line, 'pointIsAlreadyDressed');
        let stroke;
        if (!dressed) {
            ////longer part of optimization: creates svg
            const tpclass = sDomF.toCssIdentifier(
                          (ns.haz(lineAttr, 'tpclass')) || pName
            );
            const ww          = sDomF.getFixedColor(tpclass);
            stroke          = ns.haz(line, 'pcolor') || han(lineAttr, 'stroke', ww);
            const cssClass    = ns.h(lineAttr, 'cssClass') ?
                              lineAttr['cssClass'] + ' ' :  '';
            //adds params to line:
            line.finalCssClass  = cssClass + 'tp-' + tpclass;
            line.pname          = pName;

            const argsvg = {
                svgel: ns.haz(line, 'svgel'),

                parent: stdMod.mmedia,
                pivots: pivotsMedPos,
                'stroke-width': line.finalStrokeWidth.toFixed(4),
                'stroke-linecap': 'round'
            }
            line.svgel = sv.polyline(argsvg);
            const svgel$ = line.svgel$ = $$.$(line.svgel);

            svgel$.cls(line.finalCssClass);
        } else {
            ////shorter part of optimization
            sv.updatePolyline({
                pivots: pivotsMedPos,
                svgel: line.svgel,
                strokeWidth: line.finalStrokeWidth.toFixed(4),
            });
        }
        if (vectorTipIx || vectorTipIx === 0) {
            paintsVectorTips({ vectorTipIx, pivots, line, });
        }
        line.svgel$.toggleClass('undisplay', ns.haz(line, 'undisplay'));
        //updates pivots in line:
        line.pivots = [pv0, pv1];

        //=================================================
        // //\\ draws line caption
        //=================================================
        //todm bad name: caption is too generic
        //hard to package-search
        const caption = ns.haz(lineAttr, 'caption') ||
                      ns.haz(line, 'caption') || '';
            const fontSize = 20;

            const lposXSugar = 0.5;
            const lposYSugar = han(lineAttr, 'lposYSugar', -0.3);
            const pvs = pivotsMedPos;
            const lposX = (pvs[0][0] + pvs[1][0]) / 2;
            const lposY = (pvs[0][1] + pvs[1][1]) / 2;
            const dir = [pvs[1][0] - pvs[0][0], pvs[1][1] - pvs[0][1]];
            const segAngle = Math.atan2(
                    dir[1] * sconf.MONITOR_Y_FLIP, //y, screen to model angle
                    dir[0]
            );
            const leftNormAngle = segAngle + Math.PI/2;
            const SHIFT = has(lineAttr, 'captionShiftNorm') ?
                            lineAttr.captionShiftNorm : 18;

            const finalPosX = lposX + SHIFT * Math.cos(leftNormAngle)
                            - fontSize * lposXSugar;
            const finalPosY = lposY
                            //eye to screen view
                            + sconf.MONITOR_Y_FLIP * SHIFT * Math.sin(leftNormAngle)
                            - fontSize * lposYSugar;

            if (!line.pointIsAlreadyDressed) {
                line.pnameLabelsvg = ns.svg.printText({
                text: caption,
                    stroke: stroke,
                    fill: stroke,
                    "stroke-width": haz(lineAttr, "stroke-width") || 1,
                    parent: stdMod.mmedia,
                    style: {
                        'font-size': line.fontSize + 'px',
                        'line-height': '1',
                    },
                });
                line.pnameLabelsvg$ = $$.$(line.pnameLabelsvg)
                    .cls(line.finalCssClass)
                    //"tobold" makes all "line-labels" "tp - boldable"
                    .addClass('tofill tobold hover-width')
                    ;
            }

            line.pnameLabelsvg$
                .aNS('x', finalPosX.toFixed()+'px')
                .aNS('y', finalPosY.toFixed()+'px')
                ;
            line.pnameLabelsvg$.toggleClass(
                'undisplay',
                haz(rg, 'allLettersAreHidden') || haz(line, 'undisplay')
            );
        //=================================================
        // \\// draws line caption
        //=================================================
        line.pointIsAlreadyDressed = true;
        return line;
    }

    function paintsVectorTips({ vectorTipIx, pivots, line, }) {
        const tipFraction = haz(line, 'tipFraction');
        const TIP_FRACTION = Math.abs(tipFraction) ||  0.2;
        const vectEnd = pivots[vectorTipIx].medpos;
        const vectStart = pivots[(vectorTipIx+1)%2].medpos;
        const { abs, unit, normal } = mat.unitAndNormal(
                [vectEnd[0]-vectStart[0], vectEnd[1]-vectStart[1]]);
        const tF = (TIP_FRACTION * abs) || 1; //vector can be 0
        const tipLength =
                tipFraction ? tF :
                Math.min(
                    //min is sensetive to diagram scale
                    10 * sconf.pictureWidth * 0.0025, tF
                );
        const tipStart = abs-tipLength;
        const vecTipStart = [vectStart[0] + unit[0] * tipStart,
                            vectStart[1] + unit[1] * tipStart];
        const ARROW_TANGENT = tipFraction < 0 ?
            0.15 :
            line.finalStrokeWidth * 1.5 / tipLength;
        const tipHeight = Math.max(sconf.thickness*1.5, tipLength * ARROW_TANGENT);
        const tipPivots = [
            [vecTipStart[0] + normal[0]*tipHeight, vecTipStart[1] + normal[1]*tipHeight],
            [vecTipStart[0] - normal[0]*tipHeight, vecTipStart[1] - normal[1]*tipHeight],
              vectEnd,
            //this point closes poly.
            [vecTipStart[0] + normal[0]*tipHeight, vecTipStart[1] + normal[1]*tipHeight],
        ];
        line.vectorArrowSvg = sv.polyline({
            svgel: ns.haz(line, 'vectorArrowSvg'),
            parent: stdMod.mmedia,
            pivots: tipPivots,
        });
        const tipFill = haz(line, 'tipFill');
        if (tipFill) {
            line.vectorArrowSvg.style.fill = tipFill;
            line.vectorArrowSvg.style.stroke = tipFill;
        }
        line.vectorArrowSvg$ = $$.$(line.vectorArrowSvg)
            .toggleClass('undisplay', ns.haz(line, 'undisplay'))
            .cls(line.finalCssClass + ' tofill')
            ;
    }

    ///makes short line name: AB from A and B
    ///returns: rg element
    function str2line(str, lineAttr) {
        //all this fuss with pivotNames is for Prop1,2 non-standard
        //line names without comma,
        //there is no pivotNames param. in "normal lemma",
        let pns = haz(rg[str], 'pivotNames');
        if (!pns) {
            let splitToken;
            if (str.indexOf(',') > -1) {
                ////legally built line name
                splitToken = ',';
            } else if (str.length === 2) {
                splitToken = '';
            } else {
                throw new Error('ambiguous line pivots name = ' + str);
            }
            pns = str.split(splitToken);
        } else if (!haz(rg, pns[0])) {
            throw Error('Missed pivot name = ' + pns[0]);
        }
        const pivots = [rg[pns[0]], rg[pns[1]]];

        const cssClass = haz(lineAttr, 'cssClass');
        let strokeWidth = 2;
        if (sconf.sappId === "b1sec1lemma2" || sconf.sappId === "b1sec1lemma3") {
            strokeWidth = 1;
        }
        const lineAttrPassed = {
            cssClass: 'tostroke thickable' +
                               (cssClass ? ' ' + cssClass : ''),
            'stroke-width': ns.sn('stroke-width', lineAttr, strokeWidth),
            caption: haz(lineAttr, 'caption'),
        };
        ///todm: this code is extremely non-automated:
        if (has(lineAttr, 'captionShiftNorm')) {
            lineAttrPassed.captionShiftNorm = lineAttr.captionShiftNorm;
        }
        lineAttrPassed.lposYSugar = haz(lineAttr, 'lposYSugar');
        return pivots_2_svgLineInRg(
            str,
            pivots,
            lineAttrPassed,
        );
    }
    //==============================================
    // \\// creates svg-line or updates it if exists
    //==============================================
})();
