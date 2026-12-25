(function () {
    const { sn, eachprop, has,
            fconf, sconf, ssF, toreg, rg, stdMod, originalPoints,
    } = window.b$l.apptree({ stdModExportList: {
            configuresPointsAndLines,
            registersShapes,
            createsPolygons,
        },
    });
    const decor = sn('decor', stdMod);
    const polygons = sn('shapes', sconf);
    const prop2Corollary = fconf.sappId === 'b1sec2prop2' ?
        'logic_phase--corollary' : 'logic_phase--none';
    const prop1Corollary = fconf.sappId === 'b1sec2prop2' ?
        'logic_phase--none' : 'logic_phase--corollary';
    return;


    //-------------------------------------------------------
    // //\\ declares decorations
    //      complimentary to and runs after
    //      sconf.js::init_conf(),
    //
    //      runs only once at start of init_model_parameters,
    //-------------------------------------------------------
    function configuresPointsAndLines() {
        const topicColors = stdMod.choosesTopicColors();

        //lemma modes
        const prop1Proof = fconf.sappId === 'b1sec2prop2' ?
            'logic_phase--none' : 'logic_phase--proof';
        const proofOrProp2Corollary = fconf.sappId === 'b1sec2prop2' ?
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
            A: { showsFrom: -2, showsUntil: 1111111111,
                    draggableX: true, draggableY: true,
                  },
            B: { showsFrom: -2, showsUntil: 1111111111,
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
                    showsFrom: 6,
                    letterAngle: 62,
                    letterRotRadius: 21,
            },
            D: { showsFrom: 10,
                    letterAngle: 80,
            },
            E: { showsFrom: 14,
                    letterAngle: 90,
            },
            F: { showsFrom: 18,
                    letterAngle: 99,
            },
        };
        ///makes proof points disappear after a while
        eachprop(CDEF_conf, (fs) => {
            fs.showsUntil = sconf.manyTrianglesCount*4 *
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
                    showsFrom: decor.C.showsFrom,
                    showsUntil: decor.C.showsFrom,
                    letterAngle: 66,
                    cssClass: 'logic_phase--corollary',
                },
                //will be repositioned by algo
                Vprime: {
                    caption: "V′",
                    showsFrom: decor.C.showsFrom,
                    showsUntil: decor.C.showsFrom,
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
                showsFrom: decor.C.showsFrom,
                showsUntil: decor.F.showsFrom+2,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
                letterAngle: 30,
            },
            d: {
                caption: '𝑑',
                showsFrom: decor.D.showsFrom,
                showsUntil: decor.F.showsFrom+2,
                cssClass: proofOrProp2Corollary,
                letterAngle: 80,
            },
            e: {
                caption: '𝑒',
                showsFrom: decor.E.showsFrom,
                showsUntil: decor.F.showsFrom+2,
                cssClass: proofOrProp2Corollary,
                letterAngle: 80,
            },
            f: {
                caption: '𝑓',
                showsFrom: decor.F.showsFrom,
                showsUntil: decor.F.showsFrom+2,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'subessay--cor-3 logic_phase--proof',
                letterAngle: 90,
            },
        }
        // \\// c,d,e,f

        const forceTip_conf = {
            //double sagitta layed down from point B
            V: { showsFrom: -2, showsUntil: 1111111,
                    cssClass: 'logic_phase--corollary',
                    letterAngle: -50,
                    letterRotRadius: 35,
                  },
            //double sagitta layed down from point E
            Z: {
                    showsFrom: decor.F.showsFrom,
                    showsUntil: decor.F.showsUntil,
                    cssClass: prop1Corollary,
                    letterAngle: -160,
                  },
        };

        const mixedSteps_conf = {
            S: {
                    showsFrom: -2,      //always visible
                    letterAngle: -90,
                    initialR: 5 * sconf.controlsScale,
                  },
            v: {
                    caption: '𝘷𝘦𝘭𝘰𝘤𝘪𝘵𝘺',
                    showsFrom: -2, //always visible
                    draggableX: true, draggableY: true,
                  },
            P: {
                    showsFrom: -2, //always visible
                    doPaintPname: false,
                    cssClass: prop1Corollary,
                    },
            T: { showsFrom: 28,
                    showsUntil: -2,  //no end visibility
                    doPaintPname: false,
                    cssClass: prop1Corollary,
                    },
            //sagittae ABC = middle sagitta in sagittae-parallelogram,
            //layed down from point B,
            U: {
                    showsFrom: decor.C.showsFrom,
                    showsUntil: decor.C.showsUntil,
                    doPaintPname: false,
                    cssClass: 'hidden',
            },
            //sagittae DEF=middle sagitta in sagittae-parallelogram
            //layed down from point E,
            W: {
                    showsFrom: decor.F.showsFrom,
                    showsUntil: decor.D.showsUntil,
                    doPaintPname: false,
                    cssClass: 'hidden',
            },
        };
        ['B', 'C', 'D', 'E', 'F'].forEach((pname, ix) => {
            //tips of forces
            const nam1 = 'forceTip-'+ix;

            const doPaintPname = false;
            const pcolor = topicColors.force;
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
              showsFrom: -2,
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
                showsFrom: -1, //always started until ended
                cssClass: 'logic_phase--proof',
            },
            { nam: ['S', 'B'],		// SB
                showsFrom: -1, //always started until ended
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
                cssClass: prop1Corollary,
                showsFrom: -2,
            },
            { nam: ['T', 'P'],		// TP
                cssClass: prop1Corollary,
                showsFrom: -2,
            },
            { nam: ['S', 'c'],     // Sc
                cssClass: prop1Proof,
            },
            { nam: ['S', 'd'],     // Sd
                cssClass: prop1Proof,
            },
            { nam: ['S', 'e'],     // Se
                cssClass: prop1Proof,
            },
            { nam: ['S', 'f'],     // Sf
                cssClass: prop1Proof,
            },
            //this is a thin line, which remains after thick line goes away,
            { nam: ['D', 'd'],
                showsFrom: rg.D.showsFrom,
                cssClass: fconf.sappId === 'b1sec2prop2' ?
                    'logic_phase--proof logic_phase--corollary' :
                    'logic_phase--proof',
            },
            { nam: ['C', 'd'],
                showsUntil: rg.f.showsFrom,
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
                showsFrom: rg.E.showsFrom,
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
                showsUntil: rg.f.showsFrom,
            },
            { nam: ['C', 'c'], showsFrom: rg.C.showsFrom,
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
                showsFrom: rg.F.showsFrom,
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
                cssClass: 'hover-width ' + prop1Corollary,
                //for specaial width at hover
                'vectorTipIx': 1,
                'tipFraction': 0.2,
                'pcolor': topicColors.forceColor,
                'tipFill': topicColors.forceColor,
            },
            { nam: ['E', 'W'],  //saggitae at E
                cssClass: 'hover-width ' + prop1Corollary,
                'vectorTipIx': 1,
                'tipFraction': 0.4,
                'pcolor': topicColors.forceColor,
                'tipFill': topicColors.forceColor,
            },
            //------------------------------------
            // \\// cor4 prop1
            //------------------------------------
            { nam: ['B', 'V'], cssClass: 'hover-width ' + prop1Corollary }, // BV
            { nam: ['A', 'C'], cssClass: prop1Corollary },	// AC
            { nam: ['D', 'F'], cssClass: prop1Corollary },	// DF
        ];

        if (fconf.sappId === 'b1sec2prop2') {
            linesConf = linesConf.concat([
                { nam: ['c', 'Cprime'], cssClass: prop2Corollary, },
                { nam: ['C', 'Cprime'], cssClass: prop2Corollary, },
                { nam: ['S', 'Cprime'], cssClass: prop2Corollary, },
                { nam: ['B', 'Cprime'], cssClass: prop2Corollary,
                    //equal to path
                    'stroke-width': 4,
                },
                { nam: ['V', 'Vprime'], cssClass: prop2Corollary, },
                { nam: ['B', 'Vprime'], cssClass: prop2Corollary, },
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
            ///if there is not explicit showsFrom in the line element, then
            ///showsFrom in extracted from the directional point of the line segment
            const showsFrom = has(ln, 'showsFrom') ?
                ln.showsFrom : rg[ln.nam[1]].showsFrom;
            ///the same procedure happens with "end" setting
            const showsUntil = has(ln, 'showsUntil') ?
                ln.showsUntil : rg[ln.nam[1]].showsUntil;
            rgElem.showsFrom = showsFrom;
            rgElem.showsUntil = showsUntil;
        });

        stdMod.registersTopicColors(topicColors);

        //Update showsFrom for the following decorations if needed,
        //to ensure they start becoming visible for the specified steps.
        rg.SC.showsFrom = 7;
        [rg.D, rg.d, rg.Dd, rg.Cd, rg.CD, rg.SD, rg.Sd, rg.SCd].forEach(pn => {
            pn.showsFrom = rg.SC.showsFrom + 4;
        });
        [rg.E, rg.e, rg.Ee, rg.De, rg.DE, rg.SE, rg.Se, rg.SDe].forEach(pn => {
            pn.showsFrom = rg.SC.showsFrom + 8;
        });
        [rg.F, rg.Z, rg.W, rg.EW, rg.DF, rg.f, rg.Ff, rg.Ef, rg.EF,
            rg.SF, rg.Sf, rg.SEf,
        ].forEach(pn => {
            pn.showsFrom = rg.SC.showsFrom + 12;
        });

        //Update showsUntil for the following decorations, to ensure they are
        //hidden once the time slider is advanced beyond point F.
        [
            rg.c, rg.Cc, rg.Bc, rg.Sc, rg.SBc,
            rg.d, rg.Dd, rg.Cd, rg.SD, rg.Sd, rg.SCd,
            rg.e, rg.Ee, rg.De, rg.SE, rg.Se, rg.SDe,
            rg.f, rg.Ff, rg.Ef, rg.SF, rg.Sf, rg.SEf,
            rg.SA, rg.SB, rg.SC,
        ].forEach(pn => {
            pn.showsUntil = rg.f.showsFrom + 3;
        });
        //******************************
        // \\// lines config
        //******************************
    }

    function createsPolygons() {
        //path and speeds have master-index, pi, offset pi=0
        toreg('path')('pos', [rg.A.pos]);
        toreg('pathPrime')('pos', [rg.A.pos]);
        Object.keys(polygons).forEach(key => {
            const { pivotNames, cssClass } = polygons[key];
            ssF.drawsPolygon(pivotNames, cssClass);
        });
    }

    //one time call function, called in inti...
    function registersShapes() {
        //note: in svg-z-order, these fall behind
        //      decorational-"kepler-triangles" etc, but
        //      due transparency are still well-visible,
        configuresParallelograms();
        configuresFreeTriangles();
        (fconf.sappId === 'b1sec2prop2') && configuresDeviatedTriangle();
        //=========================================================
        // //\\ placeholders for body states along trajectory,
        //      Aracc postfix stands for "area-accelerating force"
        //=========================================================
                rg.forceLaws = ['B', 'C', 'D', 'E', 'F'].map(() => {
            return {
                'lawPower': sconf.force[0][0],
                'lawConstant': sconf.force[0][1],
            };
        });

        //awkward prop name. "pos"
        //area accelerating force
        toreg('tangentialForce')
            ('fractionOfCentripetal',
               sconf.fractionOfCentripetal)
            ;

        //:auxiliary params
        toreg('freePath')('pos', []);

        //forces have master-index, pi, offset  ... see media-model
        toreg('impulses')('vectors', []);
        toreg('impulsesPrime')('vectors', []);

        //spawnes path placeholder
        toreg('pathPoints')('pathPoints', []);
        //=========================================================
        // \\// placeholders for body states along trajectory,
        //=========================================================
    }

    function configuresParallelograms() {
        [
            ['A', 'B', 'C', 'V'],   //ABCV
            ['D', 'E', 'F', 'Z'],   //DEFZ
        ].forEach(pNames => {
            const pName = pNames.join('');
            const rgElem = polygons[pName] = toreg(pName)();
            rgElem.pivotNames = pNames;
            rgElem.cssClass = 'tostroke thickable hidee ' + prop1Corollary;
            rgElem.undisplay = true;
            decor[pName] = rgElem;
            //lead Point defines range and ix
            const leadPoint = 2;
            rgElem.showsFrom = rg[pNames[leadPoint]].showsFrom;
            rgElem.showsUntil = rg[pNames[leadPoint]].showsUntil;
        });
        rg.ABCV.showsFrom = 7;
        rg.DEFZ.showsFrom += 1;
        rg.DEFZ.showsUntil += 1;
    }

    function configuresFreeTriangles() {
        [   ////these triangles override free triangles attached to path
            ////in path-2-media js-code,
            ['S', 'B', 'c',],   //SBc
            ['S', 'C', 'd',],   //SCd
            ['S', 'D', 'e',],   //SDe
            ['S', 'E', 'f',],   //SEf
        ].forEach(pNames => {
            const pName = pNames.join('');
            const rgElem = polygons[pName] = toreg(pName)();
            rgElem.pivotNames = pNames;
            //expands-conf.js adds "hidee" to points and lines only
            rgElem.cssClass = 'thickable tofill hidee logic_phase--proof ' + prop2Corollary;
            rgElem.undisplay = true;
            decor[pName] = rgElem;
            const lp = rg[pNames[2]];
            rgElem.showsFrom = lp.showsFrom;
            rgElem.showsUntil = lp.showsUntil;
        });
    }

    function configuresDeviatedTriangle() {
        [
            ['S', 'B', 'Cprime',],  //SBCprime
        ].forEach(pNames => {
            const pName = pNames.join('');
            const rgElem = polygons[pName] = toreg(pName)();
            rgElem.pivotNames = pNames;
            rgElem.cssClass = 'thickable tofill hidee ' + prop2Corollary;
            rgElem.undisplay = true;
            const lp = rg[pNames[pNames.length-1]];
            decor[pName] = rgElem;
            rgElem.showsFrom = lp.showsFrom;
            rgElem.showsUntil = lp.showsUntil;
        });
    }
})();
