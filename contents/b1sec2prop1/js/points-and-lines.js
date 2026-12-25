(function () {
    const { sn, eachprop, has,
            fconf, sconf, ssF, toreg, rg, stdMod, originalPoints,
    } = window.b$l.apptree({ stdModExportList: {
            sconf_points8lines,
            sconf_2_shapes,
            shapeSconf_2_svg,
        },
    });
    const decor = sn('decor', stdMod);
    const shapesConf = sn('shapes', sconf);
    const theor2corollary = fconf.sappId === 'b1sec2prop2' ?
        'logic_phase--corollary' : 'logic_phase--none';
    const theor1corollary = fconf.sappId === 'b1sec2prop2' ?
        'logic_phase--none' : 'logic_phase--corollary';
    return;


    //-------------------------------------------------------
    // //\\ declares decorations
    //      complimentary to and runs after
    //      sconf.js::init_conf(),
    //
    //      runs only once at start of init_model_parameters,
    //-------------------------------------------------------
    function sconf_points8lines() {
        const tpel = stdMod.electsTopicColors();

        //lemma modes
        const theor1proof = fconf.sappId === 'b1sec2prop2' ?
            'logic_phase--none' : 'logic_phase--proof';
        const lemmaModes = fconf.sappId === 'b1sec2prop2' ?
            'logic_phase--proof logic_phase--corollary' :
            'logic_phase--proof';

        //******************************
        // //\\ points config
        //******************************
        //------------------------------------
        // //\\ declares decorational points
        //      A,B are special d8d points,
        //      in model space
        //------------------------------------
        const firstSteps_conf = {
            A: { decStart: -2, decEnd: 1111111111,
                    draggableX: true, draggableY: true,
                  },
            B: { decStart: -2, decEnd: 1111111111,
                    letterAngle: -45,
                  },
        };
        Object.assign(decor, firstSteps_conf);
        //----------------------------------------------------
        // //\\ proof points initial settings
        //----------------------------------------------------
        const CDEF_conf = {
            //"rg" [ 'B', 'C', 'D', 'E', 'F' ].pos <-- path[ ix + 1 ]
            C: {
                    decStart: 6,
                    letterAngle: 62,
                    letterRotRadius: 21,
            },
            D: { decStart: 10,
                    letterAngle: 80,
            },
            E: { decStart: 14,
                    letterAngle: 90,
            },
            F: { decStart: 18,
                    letterAngle: 99,
            },
        };
        ///makes proof points disappear after a while
        eachprop(CDEF_conf, (fs) => {
            fs.decEnd = sconf.numberOfManyBases*4 *
                        sconf.FIRST_POINT_LABELS_DISPLAY_LIMIT;
        });
        Object.assign(decor, CDEF_conf);
        //----------------------------------------------------
        // \\// proof points initial settings
        //----------------------------------------------------

        //----------------------------------------------------
        // //\\ theor 2 coroll. path decor
        //----------------------------------------------------
        let prime_conf = {};
        if (fconf.sappId === 'b1sec2prop2') {
            prime_conf = {
                Cprime: {
                    caption: "C′",
                    decStart: decor.C.decStart,
                    decEnd: decor.C.decStart,
                    letterAngle: 66,
                    cssClass: 'logic_phase--corollary',
                },
                //will be repositioned by algo
                Vprime: {
                    caption: "V′",
                    decStart: decor.C.decStart,
                    decEnd: decor.C.decStart,
                    letterAngle: 50,
                    cssClass: 'logic_phase--corollary',
                },
            };
        }
        //----------------------------------------------------
        // \\// theor 2 coroll. path decor
        //----------------------------------------------------

        const middleSteps_conf = {
            // //\\ c,d,e,f
            c: {
                caption: '𝑐',
                decStart: decor.C.decStart,
                decEnd: decor.F.decStart+2,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
                letterAngle: 30,
            },
            d: {
                caption: '𝑑',
                decStart: decor.D.decStart,
                decEnd: decor.F.decStart+2,
                cssClass: lemmaModes,
                letterAngle: 80,
            },
            e: {
                caption: '𝑒',
                decStart: decor.E.decStart,
                decEnd: decor.F.decStart+2,
                cssClass: lemmaModes,
                letterAngle: 80,
            },
            f: {
                caption: '𝑓',
                decStart: decor.F.decStart,
                decEnd: decor.F.decStart+2,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
                letterAngle: 90,
            },
        }
        // \\// c,d,e,f

        const forceTip_conf = {
            //double sagitta layed down from point B
            V: { decStart: -2, decEnd: 1111111,
                    cssClass: 'logic_phase--corollary',
                    letterAngle: -50,
                    letterRotRadius: 35,
                  },
            //double sagitta layed down from point E
            Z: {
                    decStart: decor.F.decStart,
                    decEnd: decor.F.decEnd,
                    cssClass: theor1corollary,
                    letterAngle: -160,
                  },
        };

        const mixedSteps_conf = {
            S: {
                    decStart: -2,      //always visible
                    letterAngle: -90,
                    initialR: 5 * sconf.controlsScale,
                  },
            v: {
                    caption: '𝘷𝘦𝘭𝘰𝘤𝘪𝘵𝘺',
                    decStart: -2, //always visible
                    draggableX: true, draggableY: true,
                  },
            P: {
                    decStart: -2, //always visible
                    doPaintPname: false,
                    cssClass: theor1corollary,
                    },
            T: { decStart: 28,
                    decEnd: -2,  //no end visibility
                    doPaintPname: false,
                    cssClass: theor1corollary,
                    },
            //sagittae ABC = middle sagitta in sagittae-parallelogram,
            //layed down from point B,
            U: {
                    decStart: decor.C.decStart,
                    decEnd: decor.C.decEnd,
                    doPaintPname: false,
                    cssClass: 'hidden',
            },
            //sagittae DEF=middle sagitta in sagittae-parallelogram
            //layed down from point E,
            W: {
                    decStart: decor.F.decStart,
                    decEnd: decor.D.decEnd,
                    doPaintPname: false,
                    cssClass: 'hidden',
            },
        };
        ['B', 'C', 'D', 'E', 'F'].forEach((pname, ix) => {
            //tips of forces
            const nam1 = 'VVV'+ix;

            const doPaintPname = false;
            const pcolor = tpel.force;
            //tips of foreces (double sagittas)
            mixedSteps_conf[nam1] = {
                doPaintPname,
                pcolor,
                initialR: 5 * sconf.controlsScale,
                draggableX: true,
                draggableY: true,
            };
        });
        Object.assign(decor, mixedSteps_conf);
        Object.assign(decor, middleSteps_conf);
        Object.assign(decor, forceTip_conf);
        Object.assign(decor, prime_conf);

        ///unifies with originalPoints
        Object.keys(decor).forEach(propKey => {
            const point = decor[propKey];
            const pointRack = originalPoints[propKey] = {};
            Object.keys(point).forEach(pointKey => {
                const pointProp = point[pointKey];
                pointRack[pointKey] = pointProp;
            });
        });

        //---------------------------------------------------
        // //\\ equalizing points in decor and rg
        //---------------------------------------------------
        eachprop(decor, (dec, pname) => {
            const rgElem = sn(pname, rg);
            rgElem.pname = pname;
            rgElem.isPoint = true;
            const doPaintPname = has(dec, 'doPaintPname') ?
                               dec.doPaintPname : true;
            Object.assign(dec, {
                doPaintPname,
                isPoint: true,
            });
            Object.assign(rg[pname], dec);
            Object.assign(dec, rg[pname]);
            rg[pname] = dec;
        });
        //---------------------------------------------------
        // \\// equalizing decor and rg
        // \\// points config
        //******************************

        //******************************
        // //\\ lines config
        //******************************
        let linesConf = [

            { nam: ['A', 'v'],
              decStart: -2,
              cssClass: 'tp-supplementColor',
              vectorTipIx: 1,
              tipFraction: 0.15,
              'stroke-width': 5,
            },
            { nam: ['A', 'B'], },  // AB
            ////todm possibly redundant, isn't pathSegment-' + pix enough?
            { nam: ['B', 'C'], },  // BC
            { nam: ['C', 'D'], },  // CD
            { nam: ['D', 'E'], },  // DE
            { nam: ['E', 'F'], },  // EF

            // //\\ raddi
            { nam: ['S', 'A'],		// SA
                decStart: -1, //always started until ended
                cssClass: 'logic_phase--proof',
            },
            { nam: ['S', 'B'],		// SB
                decStart: -1, //always started until ended
                cssClass: 'logic_phase--proof',
            },
            { nam: ['S', 'C'],		// SC
                cssClass: 'logic_phase--proof',
            },
            { nam: ['S', 'D'],		// SD
                cssClass: 'logic_phase--proof',
            },
            { nam: ['S', 'E'],		// SE
                cssClass: 'logic_phase--proof',
            },
            { nam: ['S', 'F'],		// SF
                cssClass: 'logic_phase--proof',
            },
            // \\// raddi

            { nam: ['S', 'P'],		// SP
                cssClass: theor1corollary,
                decStart: -2,
            },
            { nam: ['T', 'P'],		// TP
                cssClass: theor1corollary,
                decStart: -2,
            },
            { nam: ['S', 'c'],     // Sc
                cssClass: theor1proof,
            },
            { nam: ['S', 'd'],     // Sd
                cssClass: theor1proof,
            },
            { nam: ['S', 'e'],     // Se
                cssClass: theor1proof,
            },
            { nam: ['S', 'f'],     // Sf
                cssClass: theor1proof,
            },
            //this is a thin line, which remains after thick line goes away,
            { nam: ['D', 'd'],
                decStart: rg.D.decStart,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'logic_phase--proof',
            },
            { nam: ['C', 'd'],
                decEnd: rg.f.decStart,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'logic_phase--proof',
            },
            { nam: ['D', 'e'],
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'logic_phase--proof',
            },
            { nam: ['E', 'e'],
                decStart: rg.E.decStart,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'logic_phase--proof',
            },
            //------------------------------------
            // //\\ cor3 prop1
            //------------------------------------
            //normals:
            { nam: ['B', 'c'],
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
                decEnd: rg.f.decStart,
            },
            { nam: ['C', 'c'], decStart: rg.C.decStart,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
            },
            { nam: ['E', 'f'],
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
            },
            { nam: ['F', 'f'],
                decStart: rg.F.decStart,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
            },
            //------------------------------------
            // \\// cor3 prop1
            //------------------------------------

            //------------------------------------
            // //\\ cor4 prop1
            //------------------------------------
            { nam: ['B', 'U'], //saggitae at B
                cssClass: 'hover-width ' + theor1corollary,
                //for specaial width at hover
                'vectorTipIx': 1,
                'tipFraction': 0.2,
                'pcolor': tpel.forceColor,
                'tipFill': tpel.forceColor,
            },
            { nam: ['E', 'W'],  //saggitae at E
                cssClass: 'hover-width ' + theor1corollary,
                'vectorTipIx': 1,
                'tipFraction': 0.4,
                'pcolor': tpel.forceColor,
                'tipFill': tpel.forceColor,
            },
            //------------------------------------
            // \\// cor4 prop1
            //------------------------------------
            { nam: ['B', 'V'], cssClass: 'hover-width ' + theor1corollary }, // BV
            { nam: ['A', 'C'], cssClass: theor1corollary },	// AC
            { nam: ['D', 'F'], cssClass: theor1corollary },	// DF
        ];

        if (fconf.sappId === 'b1sec2prop2') {
            linesConf = linesConf.concat([
                { nam: ['c', 'Cprime'], cssClass: theor2corollary, },
                { nam: ['C', 'Cprime'], cssClass: theor2corollary, },
                { nam: ['S', 'Cprime'], cssClass: theor2corollary, },
                { nam: ['B', 'Cprime'], cssClass: theor2corollary,
                    //equal to path
                    'stroke-width': 4,
                },
                { nam: ['V', 'Vprime'], cssClass: theor2corollary, },
                { nam: ['B', 'Vprime'], cssClass: theor2corollary, },
            ]);
        }

        linesConf.forEach(ln => {
            const linesArrElem = {};
            sconf.linesArray.push(linesArrElem);
            const lineName = ln.nam[0]+ln.nam[1];
            const lineConf = linesArrElem[lineName] = {};
            //equalizing rg, decor elements and lineConf,
            const rgElem = decor[lineName] = sn(lineName, rg);
            rgElem.pname = lineName;
            rgElem.pivotNames = [ln.nam[0], ln.nam[1]];
            rgElem.isPoint = false;
            ['cssClass',
                'pcolor',
                'vectorTipIx',
                'stroke-width',
                'tipFraction',
                'tipFill'
            ].forEach(pname => {
                has(ln, pname) && (lineConf[pname] = ln[pname]);
                has(ln, pname) && (rgElem[pname] = ln[pname]);
            })
            ///if there is not explicit decStart in the line element, then
            ///decStart in extracted from the directional point of the line segment
            const decStart = has(ln, 'decStart') ?
                ln.decStart : rg[ln.nam[1]].decStart;
            ///the same procedure happens with "end" setting
            const decEnd = has(ln, 'decEnd') ?
                ln.decEnd : rg[ln.nam[1]].decEnd;
            rgElem.decStart = decStart;
            rgElem.decEnd = decEnd;
        });

        stdMod.registersTopicColors(tpel);

        //Update decStart for the following decorations if needed,
        //to ensure they start becoming visible for the specified steps.
        rg.SC.decStart = 7;
        [rg.D, rg.d, rg.Dd, rg.Cd, rg.CD, rg.SD, rg.Sd, rg.SCd].forEach(pn => {
            pn.decStart = rg.SC.decStart + 4;
        });
        [rg.E, rg.e, rg.Ee, rg.De, rg.DE, rg.SE, rg.Se, rg.SDe].forEach(pn => {
            pn.decStart = rg.SC.decStart + 8;
        });
        [rg.F, rg.Z, rg.W, rg.EW, rg.DF, rg.f, rg.Ff, rg.Ef, rg.EF,
            rg.SF, rg.Sf, rg.SEf,
        ].forEach(pn => {
            pn.decStart = rg.SC.decStart + 12;
        });

        //Update decEnd for the following decorations, to ensure they are
        //hidden once the time slider is advanced beyond point F.
        [
            rg.c, rg.Cc, rg.Bc, rg.Sc, rg.SBc,
            rg.d, rg.Dd, rg.Cd, rg.SD, rg.Sd, rg.SCd,
            rg.e, rg.Ee, rg.De, rg.SE, rg.Se, rg.SDe,
            rg.f, rg.Ff, rg.Ef, rg.SF, rg.Sf, rg.SEf,
            rg.SA, rg.SB, rg.SC,
        ].forEach(pn => {
            pn.decEnd = rg.f.decStart + 3;
        });
        //******************************
        // \\// lines config
        //******************************
    }

    function shapeSconf_2_svg() {
        //path and speeds have master-index, pi, offset pi=0
        toreg('path')('pos', [rg.A.pos]);
        toreg('pathAracc')('pos', [rg.A.pos]);
        Object.keys(shapesConf).forEach(key => {
            const { pivotNames, cssClass } = shapesConf[key];
            ssF.drawsPolygon(pivotNames, cssClass);
        });
    }

    //one time call function, called in inti...
    function sconf_2_shapes() {
        //note: in svg-z-order, these fall behind
        //      decorational-"kepler-triangles" etc, but
        //      due transparency are still well-visible,
        saggPolyNames_2_rg();
        keplerPolyNames_2_rg();
        (fconf.sappId === 'b1sec2prop2') && acceleratingArea_2_rg();
        //=========================================================
        // //\\ placeholders for body states along trajectory,
        //      Aracc postfix stands for "area-accelerating force"
        //=========================================================
        toreg('force');
        rg.force.inarray = ['B', 'C', 'D', 'E', 'F'].map(() => {
            return {
                'lawPower': sconf.force[0][0],
                'lawConstant': sconf.force[0][1],
            };
        });

        //awkward prop name. "pos"
        //area accelerating force
        toreg('forceAracc')
            ('tangentialForcePerCentripetal_fraction',
               sconf.tangentialForcePerCentripetal_fraction)
            ;

        //:auxiliary params
        toreg('freePath')('pos', []);

        //forces have master-index, pi, offset  ... see media-model
        toreg('impulses')('vectors', []);
        toreg('impulsesAracc')('vectors', []);

        //spawnes path placeholder
        toreg('pathRacks')('pathRacks', []);
        //=========================================================
        // \\// placeholders for body states along trajectory,
        //=========================================================
    }

    function saggPolyNames_2_rg() {
        [
            ['A', 'B', 'C', 'V'],   //ABCV
            ['D', 'E', 'F', 'Z'],   //DEFZ
        ].forEach(pNames => {
            const pName = pNames.join('');
            const rgElem = shapesConf[pName] = toreg(pName)();
            rgElem.pivotNames = pNames;
            rgElem.cssClass = 'tostroke thickable hidee ' + theor1corollary;
            rgElem.undisplay = true;
            decor[pName] = rgElem;
            //lead Point defines range and ix
            const leadPoint = 2;
            rgElem.decStart = rg[pNames[leadPoint]].decStart;
            rgElem.decEnd = rg[pNames[leadPoint]].decEnd;
        });
        rg.ABCV.decStart = 7;
        rg.DEFZ.decStart += 1;
        rg.DEFZ.decEnd += 1;
    }

    function keplerPolyNames_2_rg() {
        [   ////these triangles override free triangles attached to path
            ////in path-2-media js-code,
            ['S', 'B', 'c',],   //SBc
            ['S', 'C', 'd',],   //SCd
            ['S', 'D', 'e',],   //SDe
            ['S', 'E', 'f',],   //SEf
        ].forEach(pNames => {
            const pName = pNames.join('');
            const rgElem = shapesConf[pName] = toreg(pName)();
            rgElem.pivotNames = pNames;
            //expands-conf.js adds "hidee" to points and lines only
            rgElem.cssClass = 'thickable tofill hidee logic_phase--proof ' + theor2corollary;
            rgElem.undisplay = true;
            decor[pName] = rgElem;
            const lp = rg[pNames[2]];
            rgElem.decStart = lp.decStart;
            rgElem.decEnd = lp.decEnd;
        });
    }

    function acceleratingArea_2_rg() {
        [
            ['S', 'B', 'Cprime',],  //SBCprime
        ].forEach(pNames => {
            const pName = pNames.join('');
            const rgElem = shapesConf[pName] = toreg(pName)();
            rgElem.pivotNames = pNames;
            rgElem.cssClass = 'thickable tofill hidee ' + theor2corollary;
            rgElem.undisplay = true;
            const lp = rg[pNames[pNames.length-1]];
            decor[pName] = rgElem;
            rgElem.decStart = lp.decStart;
            rgElem.decEnd = lp.decEnd;
        });
    }
})();
