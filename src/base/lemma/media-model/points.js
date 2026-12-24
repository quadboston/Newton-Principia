(function () {
    const {
        sn, $$, nsmethods, haz, has, han, nssvg,
        sconf, sDomF, ssF, topicStyles, rg, toreg,
        stdMod,
    } = window.b$l.apptree({
        ssFExportList: {
            upcreate__pars2rgShape,
            declareGeomtric,
            pos2pointy,
            doPaintPoints,
        },
    });
    //unlucky name: must be aka ssF.rgPos2svgPoint
    ssF.rgPos2rgMedia = pos2pointy; //modifies svg-dom, more sensible alias
    const ownProp = Object.prototype.hasOwnProperty;
    return;


    //==============================================
    // //\\ Adds DOM and decorations to pointRack
    //      creates or modifies svg-dom
    //==============================================
    ///Input:
    ///       required
    ///         pName - name of rg-namespace-rack
    ///         rg[ pName ].pos - must exist
    ///       optional:
    ///         attrs, 'tpclass',
    ///         haz( pt, 'svgel' )
    ///         attrs: see below: //optional attrs
    ///Does:  main thing is adding coordinates converted
    ///       from model space to media-space
    ///       pt.medpos = //mod 2 inn//
    ///Twins: doPaintLetter8kernel( pname )
    ///       which does more work for this function
    ///Returns: rg[ pName ]
    function pos2pointy(pName, attrs,) {
        attrs = attrs || {};
        const pt = rg[pName];

        //if points are flagged as 'unscalable', then
        //they are immune to scaling when user scales diagram with mouse
        pt.medpos = haz(pt, 'unscalable') ? ssF.mod2inn_original(pt.pos,) :
                                              ssF.mod2inn(pt.pos,);
        const dressed = ownProp.call(pt, 'pointIsAlreadyDressed');
        if (!dressed) {
            ////long, initial version of pos2pointy
            const tpclass = nsmethods.toCssIdentifier(
                          (haz(attrs, 'tpclass')) || pName
            );
            let cssClass = has(attrs, 'cssClass') ? attrs['cssClass'] + ' ' :  '';
            if (has(pt, 'classmark')) {
                cssClass += pt.classmark + ' ';
            }
            pt.pname                = pName;
            //optional attrs
            pt.stroke               = haz(pt, 'stroke') ||
                                      han(attrs, 'stroke', sDomF.getFixedColor(tpclass));
            pt.fill                 = haz(pt, 'fill') ||
                                      han(attrs, 'fill', sDomF.getFixedColor(tpclass));
            pt.initialStrokeWidth   = han(attrs, 'stroke-width', 0);
            pt.initialR             = han(pt, 'initialR', han(attrs, 'r', 4));

            const argsvg = {
                parent: stdMod.mmedia,
                type: 'circle',
                'stroke-width': pt.initialStrokeWidth * sconf.thickness,
                cx: pt.medpos[0],
                cy: pt.medpos[1],
                r: pt.initialR * sconf.thickness,
                style: haz(pt, 'style'),
            };

            ///shapes without pName presribed in Topics do
            ///paint colors in own attributes
            const topicId = nsmethods.toCssIdentifier(pName);
            const tpactive = haz(topicStyles, topicId);
            if (!tpactive) {
                argsvg.fill = pt.fill;
                argsvg.stroke = pt.stroke;
            };
            pt.svgel = nssvg.u(argsvg);
            const svgel$ = pt.svgel$ = $$.$(pt.svgel);

            //todm patch which overrides tp-opacity model for points only,
            //but patches only for lemmas covered with this subroutine and this patch,
            svgel$().style['fill-opacity'] = '1';
            const wwClass = cssClass + 'tp-' +  tpclass;
            pt.svgel.setAttributeNS(null, 'class', wwClass);
        } else {
            ////optimized, updating version of pos2pointy
            const svgel = pt.svgel;
            svgel.setAttributeNS(null, 'stroke-width',
                                  pt.initialStrokeWidth * sconf.thickness);
            svgel.setAttributeNS(null, 'cx', pt.medpos[0]);
            svgel.setAttributeNS(null, 'cy', pt.medpos[1]);
            svgel.setAttributeNS(null, 'r', pt.initialR * sconf.thickness);
        }


        if (has(pt, 'undisplayAlways')) {
            pt.svgel$.toggleClass('undisplay', pt.undisplayAlways);
        } else {
            pt.svgel$.toggleClass('undisplay',
                             !haz(pt, 'displayAlways') && haz(pt, 'undisplay')
            );
        }
        pt.pointIsAlreadyDressed = true;
        return pt;
    }
    //==============================================
    // \\// Adds DOM and decorations to pointRack
    //==============================================


    ///-----------------------------------------------
    /// paints latin letters for points
    ///-----------------------------------------------
    function doPaintLetter8kernel(pname,) {
        const rgX = rg[pname];
        ///adds fake points over draggable points to
        ///make white kernels drawn above lines
        ///move_2_updates is a flag of point for being a draggee
        if (
            has(rgX, 'move_2_updates') || has(rgX, 'doWhiteKernel')
        ) {
            const fakeName = pname+'-kernel';
            const wp = rg[pname].pos;
            let rgXX = rg[fakeName];

            //removes kernel visully if requested
            const undisplay = haz(rg[pname], 'hideD8Dpoint') ||
                            haz(rg[pname], 'undisplay');

            if (!has(rg, fakeName) || !has(rg[fakeName], 'pos')) {
                ////...decorates for the first time and updates
                rgXX = toreg(fakeName)
                    ('pos', [wp[0], wp[1]])
                    ('undisplay', undisplay)
                    ();

                if (haz(rg[pname], 'unscalable')) {
                    rgXX.unscalable = rg[pname].unscalable;
                }
                pos2pointy(
                    fakeName,
                    {
                        'stroke': rgX.pcolor,
                        'fill': 'white',
                        r: han(rgX, 'initialR', sconf.handleRadius),
                        tpclass: '',
                    },
                );
            } else {
                ////...updates
                rgXX.pos[0] = wp[0];
                rgXX.pos[1] = wp[1];
                rgXX.undisplay = undisplay;
                pos2pointy(fakeName, null,); //updates
            }
        }
        if (rgX.doPaintPname && rgX.caption !== '') {
            const lposX = rgX.letterOffsetX + rgX.medpos[0];
            const lposY = rgX.letterOffsetY + rgX.medpos[1];

            const strokeCol   = haz(rgX, 'letterColor') || rgX.pcolor || 'black';
            const fillCol     = haz(rgX, 'letterColor') || rgX.pcolor || 'black';

            const txtstyle = {
                    'font-size': rgX.fontSize.toFixed() + 'px',
                    'line-height': '1',
                    stroke: strokeCol, //fix
                    fill: fillCol,
            };
            const lposX_rounded = lposX.toFixed();
            const lposY_rounded = lposY.toFixed();
            rgX.pnameLabelsvg = nssvg.printText({
                text: rgX.caption || pname,
                "stroke-width": 1,
                svgel: rgX.pnameLabelsvg,
                parent: stdMod.mmedia,
                x: lposX_rounded + 'px',
                y: lposY_rounded + 'px',
                style: txtstyle,
            });

            const $$$svg = $$.$(rgX.pnameLabelsvg);
            $$$svg.toggleClass(
                'undisplay',
                !haz(rgX, 'displayAlways') &&
                (
                    // messages, unlike letters, show before the user
                    // interacts with the diagram
                    (haz(rg, 'allLettersAreHidden') &&
                      !haz(rgX, 'showsWhileLettersHidden')) ||
                    haz(rgX, 'undisplay')
                )
            );

            const txtclass = haz(rgX, 'classmark');
            if (txtclass) {
                $$$svg.addClass(txtclass);
            }
            //make tp - boldable all points labels:
            $$$svg.addClass('tobold');
        } else {
            ////bug fix: June 3, 2021
            const wwSvg = haz(rgX, 'pnameLabelsvg');
            $$.$(wwSvg).toggleClass('undisplay', true);
        }
    }


    //-------------------------------------------------
    // //\\ adds to points their media position
    //      and sets point's color
    //-------------------------------------------------
    function doPaintPoints() {
        Object.keys(sconf.pname2point).forEach(pname => {
            pos2pointy(pname, sconf.pointDecoration,);
            doPaintLetter8kernel(pname,);
        });
    }
    //-------------------------------------------------
    // \\// adds to points their media position
    //-------------------------------------------------


    ///declares whirl (do call it modShape?)
    ///for model and simulation/user scenario;
    ///               not for view for media and GUI;
    ///whirl is geometrical-shape-in-model: point, line, ...
    ///we don't want to call them "shape" because it collides with word "shape" in svg
    ///which is GUI-geometrical shape - visula representation thing;
    function upcreate__pars2rgShape({ pname, pos, }) {
        const rgX = toreg(pname)
            ('pname', pname)
            ('pos', pos)
            ();
        //todm ... programming unwanted surprises
        sn('pname2point', sconf)[pname] = pos;
        return rgX;
    }


    ///declares geometric for model and simulation/user scenario;
    ///               not for view for media and GUI;
    ///geometric is geometrical-shape-in-model: point, line, ...
    ///we don't want to call them "shape" because it collides with word "shape" in svg
    ///which is GUI-geometrical shape - visula representation thing;
    function declareGeomtric({
        pname,
        pos,
        caption,        //optional
    }) {
        let rgX = haz(rg, pname);
        let rgpos;
        if (rgX) {
            ////rgX does already exist
            rgpos = haz(rgX, 'pos');
            if (rgpos && pos) {
                rgX.pos[0] = pos[0];
                rgX.pos[1] = pos[1];
            }
        }

        //.................................
        //preserves pos reference if exists
        pos = rgpos || pos;
        //.................................
        rgX = toreg(pname)
            ('pname', pname)
            ('pos', pos)
            ();
        //preserves pos reference if exists
        sn('pname2point', sconf)[pname] = pos;
        rgX.medpos = ssF.mod2inn(pos,);
        rgX.caption = caption;
        return rgX;
    }
})();
