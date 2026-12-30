// Lines: draws them as svg polylines, with labels and arrowheads.
//
// Some of the properties of a registered line, rg[name]:
//   'stroke-width'  comes before the width given to drawsLine
//   undisplay       hides the line, its label and its arrowhead
//   vectorTipIx     draws an arrowhead at pivots[vectorTipIx]
//   tipFraction     length of the arrowhead as a fraction of the line's;
//                   a negative fraction makes its width follow its length
//   tipFill         color of the arrowhead
// expands-conf.js fills them in from the page's settings.
(function () {
    const {
        $$, nssvg, haz, mat,
        sconf, ssF, sDomF, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            drawsLine,
            drawsConfiguredLine,
        },
    });
    return;


    // Draws a line listed in the page's settings, sconf.linesArray.
    // Its name tells the points it joins, "AB" or "A,sagitta",
    // unless rg[name].pivotNames does.
    function drawsConfiguredLine(name, lineConf) {
        const pivots = pivotNamesOfLine(name).map(pname => {
            if (!haz(rg, pname)) {
                throw new Error(`line "${name}" has no point "${pname}"`);
            }
            return rg[pname];
        });
        const isThin = ['b1sec1lemma2', 'b1sec1lemma3'].includes(sconf.sappId);
        const cssClass = haz(lineConf, 'cssClass');
        return drawsLine(name, pivots, {
            'stroke-width': isThin ? 1 : 2,
            ...lineConf,
            cssClass: 'tostroke thickable' + (cssClass ? ' ' + cssClass : ''),
        });
    }

    function pivotNamesOfLine(name) {
        const pivotNames = haz(rg[name], 'pivotNames');
        if (pivotNames) return pivotNames;
        if (name.includes(',')) return name.split(',');
        if (name.length === 2) return name.split('');
        throw new Error(`can't tell the end points of line "${name}"`);
    }


    // Draws the line between the points pivots[0] and pivots[1], or updates it.
    // options, all optional:
    //   cssClass
    //   tpclass           topic the line is highlighted with; by default, name
    //   stroke            color of the label; the line's own pcolor comes first
    //   'stroke-width'
    //   caption           text of the label
    //   captionShiftNorm  distance of the label from the line, to its left
    //                     when looking from pivots[0] to pivots[1]
    //   lposYSugar        moves the label up, in font sizes
    function drawsLine(name, pivots, options = {}) {
        const line = toreg(name)();
        const strokeWidth = haz(line, 'stroke-width') ?? options['stroke-width'] ?? 1;
        const topicId = sDomF.toCssIdentifier(options.tpclass || name);
        const cssClass = (options.cssClass ? options.cssClass + ' ' : '') +
            'tp-' + topicId;
        const isHidden = haz(line, 'undisplay');

        pivots.forEach(setsMedpos);
        line.pivots = [pivots[0], pivots[1]];
        const ends = line.pivots.map(pivot => pivot.medpos);

        const isNew = !haz(line, 'svgel$');
        if (isNew) {
            line.pname = name;
            line.svgel = nssvg.polyline({
                parent: stdMod.svgScene,
                pivots: ends,
                'stroke-width': strokeWidth.toFixed(4),
            });
            line.svgel$ = $$.wrap(line.svgel).addClass(cssClass);
        } else {
            nssvg.updatePolyline({
                pivots: ends,
                svgel: line.svgel,
                strokeWidth: strokeWidth.toFixed(4),
            });
        }
        line.svgel$.toggleClass('undisplay', isHidden);

        const tipIx = haz(line, 'vectorTipIx');
        if (tipIx === 0 || tipIx === 1) {
            drawsArrowhead({
                line, cssClass, strokeWidth, isHidden,
                start: ends[1 - tipIx],
                tip: ends[tipIx],
            });
        }

        if (isNew) {
            const color = haz(line, 'pcolor') || options.stroke ||
                sDomF.getFixedColor(topicId);
            createsLabel({ line, cssClass, strokeWidth, color, caption: options.caption });
        }
        updatesLabel({
            line, ends, isHidden,
            shift: options.captionShiftNorm,
            liftInFontSizes: options.lposYSugar,
        });
        return line;
    }

    function setsMedpos(point) {
        if (haz(point, 'unscalable')) {
            point.medpos = ssF.modelToUnzoomedMedia(point.pos);
        } else if (!haz(point, 'medpos')) {
            point.medpos = ssF.modelToMedia(point.pos);
        }
    }


    // draws the arrowhead, or updates it; start and tip are media positions
    function drawsArrowhead({ line, cssClass, strokeWidth, isHidden, start, tip }) {
        const { abs, unit, normal } = mat.unitAndNormal(
            [tip[0] - start[0], tip[1] - start[1]]);
        const tipFraction = haz(line, 'tipFraction');

        // the 1 is for lines of zero length
        let length = (Math.abs(tipFraction) || 0.2) * abs || 1;
        if (!tipFraction) {
            length = Math.min(sconf.pictureWidth * 0.025, length);
        }
        const halfWidth = Math.max(
            1.5,
            tipFraction < 0 ? length * 0.15 : strokeWidth * 1.5
        );

        const base = [tip[0] - unit[0] * length, tip[1] - unit[1] * length];
        const corner1 = [base[0] + normal[0] * halfWidth, base[1] + normal[1] * halfWidth];
        const corner2 = [base[0] - normal[0] * halfWidth, base[1] - normal[1] * halfWidth];
        line.vectorArrowSvg = nssvg.polyline({
            svgel: haz(line, 'vectorArrowSvg'),
            parent: stdMod.svgScene,
            pivots: [corner1, corner2, tip, corner1],
        });
        const tipFill = haz(line, 'tipFill');
        if (tipFill) {
            line.vectorArrowSvg.style.fill = tipFill;
            line.vectorArrowSvg.style.stroke = tipFill;
        }
        line.vectorArrowSvg$ = $$.wrap(line.vectorArrowSvg)
            .toggleClass('undisplay', isHidden)
            .addClass(cssClass + ' tofill');
    }


    //==============================================
    // //\\ label
    //==============================================
    function createsLabel({ line, cssClass, strokeWidth, color, caption }) {
        line.pnameLabelsvg = nssvg.printText({
            text: caption,
            stroke: color,
            fill: color,
            'stroke-width': strokeWidth,
            parent: stdMod.svgScene,
            style: {
                'font-size': line.fontSize + 'px',
                'line-height': '1',
            },
        });
        line.pnameLabelsvg$ = $$.wrap(line.pnameLabelsvg)
            .addClass(cssClass)
            .addClass('tofill tobold hover-width');
    }

    // places the label beside the middle of the line
    function updatesLabel({ line, ends, isHidden, shift = 18, liftInFontSizes = -0.3 }) {
        const NOMINAL_FONT_SIZE = 20;
        const [start, end] = ends;
        // media y points down, so the normal points to the line's right
        const { normal } = mat.unitAndNormal([end[0] - start[0], end[1] - start[1]]);
        const x = (start[0] + end[0]) / 2 - normal[0] * shift - NOMINAL_FONT_SIZE / 2;
        const y = (start[1] + end[1]) / 2 - normal[1] * shift -
            NOMINAL_FONT_SIZE * liftInFontSizes;
        line.pnameLabelsvg$
            .attr('x', x.toFixed() + 'px')
            .attr('y', y.toFixed() + 'px')
            .toggleClass('undisplay', haz(rg, 'allLettersAreHidden') || isHidden);
    }
    //==============================================
    // \\// label
    //==============================================
})();
