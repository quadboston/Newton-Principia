// Turns the page's settings, sconf.js, into the registered points and lines
// of the diagram, rg[name], and into the colors of the topics.
(function () {
    const {
        sn, haz, has, eachprop,
        rg, fconf, sconf, ssF, sDomF, toreg,
        topicColors_repo, topicColors_repo_camel2col,
    } = window.b$l.apptree({ ssFExportList: { expandConfig } });

    // for a picture of 1000 pixels
    const LETTER_ROTATION_RADIUS_PER_1000 = 30;
    // from the start of a letter's baseline to its center
    const LETTER_CENTER_X_PER_FONT_SIZE = 0.2;
    const LETTER_CENTER_Y_PER_FONT_SIZE = 0.3;
    return;


    // called by app-main.js after the page's own init_conf
    function expandConfig() {
        setScales();
        // later colors replace earlier ones of the same name
        registerTopicColors();
        expandPoints();
        expandLines();

        // the thickness of highlighted and other lines
        sn('hover_width', sconf, Math.max(1, sconf.default_tp_stroke_width));
        sn('nonhover_width', sconf, Math.max(1, sconf.hover_width / 2));
    }


    // Sets the values which coordinates.js uses to convert positions.
    function setScales() {
        // The place of the model's origin in the book's picture, in pixels.
        // It has two names: modorInPic changes when the reader moves the
        // diagram, and origin_onPicture stays.
        const originX = sconf.modorInPicX ?? sconf.originX_onPicture;
        const originY = sconf.modorInPicY ?? sconf.originY_onPicture;
        Object.assign(sconf, {
            modorInPicX: originX,
            modorInPicY: originY,
            originX_onPicture: originX,
            originY_onPicture: originY,

            // the first scale stays when the reader zooms the diagram
            originalMod2inn_scale: sconf.mod2inn_scale,
            inn2mod_scale: 1 / sconf.mod2inn_scale,
            // y goes up in the model and down on the screen
            MONITOR_Y_FLIP: -1 * fconf.mod2inn_scaleY,

            innerMediaWidth: sconf.pictureWidth,
            innerMediaHeight: sconf.pictureHeight + sconf.SLIDERS_LEGEND_HEIGHT,
        });
    }

    // Letters are larger in a larger picture.
    function pictureSizePer1000() {
        return Math.max(sconf.pictureWidth, sconf.pictureHeight) / 1000;
    }


    //==============================================
    // //\\ colors
    //==============================================
    function registerTopicColors() {
        eachprop(sconf.topicColors_elected, (color, name) => {
            toreg(name)('pname', name);
            registerTopicColor(name, color);
        });
    }

    function registerTopicColor(name, color) {
        topicColors_repo[sDomF.toCssIdentifier(name)] = color;
        topicColors_repo_camel2col[name] = color;
    }

    // Without a color of its own, the shape gets the color of the topic with
    // its name.
    function setColor(shape, name, color) {
        if (color === undefined) {
            shape.pcolor = sDomF.getFixedColor(name);
        } else {
            registerTopicColor(name, color);
            shape.pcolor = sDomF.getFixedColor(color);
        }
    }
    //==============================================
    // \\// colors
    //==============================================


    // A class like "subessay--goal" shows the shape in that subessay, tab or
    // version. "hidee" hides it in the others, see essay-html.js.
    function addHidee(cssClass) {
        return cssClass.indexOf('--') > 0 ? cssClass + ' hidee' : cssClass;
    }


    //==============================================
    // //\\ points
    //==============================================
    // An entry of originalPoints is a point, or an array of points which are
    // registered as name-0, name-1, ... Settings of the array itself are for
    // the points without their own.
    function expandPoints() {
        sn('pname2point', sconf);
        eachprop(sconf.originalPoints, (conf, name) => {
            conf.pcolor = haz(conf, 'pcolor') || sconf.topicColors_elected[name];
            if (Array.isArray(conf)) {
                conf.forEach((pointConf, ix) => {
                    ['draggableX', 'draggableY', 'doPaintPname'].forEach(setting => {
                        pointConf[setting] =
                            haz(pointConf, setting) ?? haz(conf, setting);
                    });
                    expandPoint(pointConf, `${name}-${ix}`);
                });
            } else {
                expandPoint(conf, name);
            }
        });
    }

    function expandPoint(conf, name) {
        const point = ssF.registersPoint({ pname: name, pos: modelPosition(conf) });
        conf.rgX = point;

        // some pages have set these in rg already
        sn('draggableX', point, haz(conf, 'draggableX') ?? false);
        sn('draggableY', point, haz(conf, 'draggableY') ?? false);

        if (has(conf, 'cssClass')) {
            conf.cssClass = addHidee(conf.cssClass);
            point.classmark = conf.cssClass;
        }
        setColor(point, name, haz(conf, 'pcolor'));
        setLetter(point, conf);

        point.undisplay = false;
        copySettings(point, conf, [
            'hideD8Dpoint',
            'undisplayAlways',
            'displayAlways',
            'showsWhileLettersHidden',
            'initialR', // radius of the point's circle
            'unscalable',
        ]);
        point.caption = haz(conf, 'caption');
        point.conditionalDrag = haz(conf, 'conditionalDrag');
        point.style = haz(conf, 'style');
    }

    // conf.pos is in pixels of the book's picture
    function modelPosition(conf) {
        const pos = haz(conf, 'pos');
        if (!pos) return [0, 0];
        const scale = sconf.inn2mod_scale;
        return [
            (pos[0] - sconf.originX_onPicture) * scale,
            (pos[1] - sconf.originY_onPicture) * (sconf.MONITOR_Y_FLIP * scale),
        ];
    }

    // The letter is placed by letterShift, or else at letterAngle, in degrees,
    // on a circle with the radius letterRotRadius around the point.
    function setLetter(point, conf) {
        const sizeScale = pictureSizePer1000();
        const fontSize = sizeScale *
            (haz(conf, 'fontSize') ?? fconf.LETTER_FONT_SIZE_PER_1000);
        let shift = haz(conf, 'letterShift');
        if (!shift) {
            const radius = sizeScale *
                (haz(conf, 'letterRotRadius') ?? LETTER_ROTATION_RADIUS_PER_1000);
            const angle = (haz(conf, 'letterAngle') ?? 0) / 180 * Math.PI;
            shift = [
                radius * Math.cos(angle) - fontSize * LETTER_CENTER_X_PER_FONT_SIZE,
                radius * Math.sin(angle) - fontSize * LETTER_CENTER_Y_PER_FONT_SIZE,
            ];
        }
        point.doPaintPname = haz(conf, 'doPaintPname') ?? true;
        point.fontSize = fontSize;
        point.letterOffsetX = shift[0];
        point.letterOffsetY = -shift[1]; // y goes down on the screen
    }
    //==============================================
    // \\// points
    //==============================================


    // Each item of linesArray has one line, { name: settings }. lines.js reads
    // some of the settings directly from there.
    function expandLines() {
        const fontSize = pictureSizePer1000() * fconf.LETTER_FONT_SIZE_PER_1000;
        eachprop(Object.assign({}, ...sconf.linesArray), (conf, name) => {
            const line = sn(name, rg);
            line.pname = name;
            line.fontSize = fontSize;
            copySettings(line, conf, [
                'caption',
                'captionShiftNorm',
                'undisplay',
                'vectorTipIx',
                'tipFraction',
                'tipFill',
                'pivotNames',
                'stroke-width',
            ]);
            // several lines may share one array in the settings
            setColor(line, name, haz(conf, 'pcolor')?.concat());
            if (haz(conf, 'cssClass')) {
                conf.cssClass = addHidee(conf.cssClass);
            }
            line.cssClass = haz(conf, 'cssClass');
        });
    }

    // copies the settings that the page gives
    function copySettings(shape, conf, names) {
        names.forEach(name => {
            if (has(conf, name)) {
                shape[name] = conf[name];
            }
        });
    }
})();
