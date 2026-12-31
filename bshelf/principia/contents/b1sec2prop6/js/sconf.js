(function(){
const { nspaste, mat, hafa, haff, fconf, sf, tprepo, tpelect, stripp,
        bezier, CONST,  CONST_MODEL, ssF, rg, stdMod,  ssD, gshapes,
        apush,
      } = window.b$l.atree({ ssFList: {
        init_conf
      }});
const el = tpelect;
const { POINT, LINE, ANGLE, CURVE, SHAPE } = CONST;
return;


function init_conf (){
    sf.FIXED_CHORD_LENGTH_WHEN_DRAGGING = false;
    sf.DO_THROTTLE_MEDIA_UPCREATE = true;

    //***************************************************************
    // //\\ original picture dimensions for svg scene
    //***************************************************************
    //for real picture if diagram's picture is supplied or
    //for graphical-media work-area if not supplied:
    sf.medWidth = 630;
    sf.medHeight = 400;

    //to comply standard layout, one must add these 2 lines:
    let medsize = sf.medWidth + sf.medHeight;
    let medsizeScale = medsize / sf.medsize_standard

    let S = [117, 322 ];
    let A = [540, 338];

    sf.medposOfModOrigin_x = S[0]; //for model's axis x
    sf.medposOfModOrigin_y = S[1]; //for model's axis y

    //model's spacial unit expressed in pixels of the picture:
    //vital to set to non-0 value
    sf.mod2med = A[0] - S[0];
    //***************************************************************
    // \\// original picture dimensions for svg scene
    //***************************************************************

    //***************************************************************
    // //\\ GUI cosmetics
    //      to see templates what to override here, do
    //      look at c onf/c onf.js or especally at c onf/lemma.c onf.js:
    //      //t/sf.text_nonhover_width   = 0.01;
    //this works for graph, not for curve: sf.nonhover_width   = 10;
    sf.nonhover_width   = 4;
    sf.hover_width   = 10;
    //***************************************************************
    sf.default_tp_lightness = 30;
    //***************************************************************
    // \\// GUI cosmetics
    //***************************************************************

    //******************************************
    // //\\ model principals parameters
    //******************************************
    sf.curve = stripp({
        qSTART: 0,
        qEND: 1,
    });
    //******************************************
    // \\// model principals parameters
    //******************************************

    //***************************************************************
    // //\\ math model auxilaries
    //***************************************************************
    sf.NORMALIZE_BY_ULTIM_IN_NON_ADDEN = false; //only for non addendum
    sf.CURVE_REVOLVES = false; //true for cyclic orbit
    sf.ADDENDUM_NORM_BY_MIN = false;
    //------------------------------
    // //\\ force time scenario
    //------------------------------
    sf.rgPq = 0.269;

    sf.FREEv = CONST_MODEL.FREEt;
    sf.DQ_SLIDER_MAX = 0,5;
    sf.DT_SLIDER_MAX = 0.15;
    //intervals of dt or dq to construct an arc for
    //fQR or sagitta,
    sf.Dt0 = 0.166; //0.1;
    sf.Dq0 = 0.2;
    sf.Ds0 = 0.2636;
    //------------------------------
    // \\// force time scenario
    //------------------------------

    sf.DT_FRACTION_OF_T_RANGE_MAX = 0.23;
    sf.qPOINTS = 1600; //2000;
    sf.tPOINTS = 1600; //2000;
    sf.sPOINTS = 1600; //2000;
    sf.gPOINTS = 200;
    //if sf.RESHAPABLE_ORBIT
    //  is omitted or 1, then once;
    //  if 2, then orbit can change, f.e. to enable zooming,
    sf.RESHAPABLE_ORBIT = 2;

    //calculation decoration and quality
    //true can be in effect only for not-"addendum":
    sf.PATH_IS_GRAPH_ABSCISS = false;
    //***************************************************************
    // \\// math model auxilaries
    //***************************************************************

    //***************************************************************
    // //\\ model comparison demo
    //***************************************************************
    sf.SHOW_FORMULAS = [
        { label : '1/r²',
          //already default: tpname: 'halfShadow',
          fun:(bP) => 1/bP.r2,
          //t// cssclass : 'tp-context tostroke etc',
        },
    ];
    //***************************************************************
    // \\// model comparison demo
    //***************************************************************

    //*************************************
    // //\\ elected colors,
    //      does import topic colors to 
    //      elected colors from
    //      c onf/lemma.c onf.js
    //*************************************
    [
        'force',
        'estimatedForce',
        'fQR',
        'curvature',
        'curvatureCircle',
        'sagitta',
        'distanceToCenter',

        'borbit',
        'body',
        'distance',
        'chord',

        'time',
        'dtime',

        'given',
        'proof',
        'result',

        'hidden',
        'context',
        'invalid',
        'shadow',
        'attention',
    ].forEach( n => { el[n]=tprepo[n].concat(); });
    el.timearc = nspaste( tprepo.time );
    el.APQ = nspaste( tprepo.borbit );
    el.attention = [0,0,0];
    //*************************************
    // \\// elected colors,
    //*************************************

    //*************************************
    // //\\ shapes
    //*************************************
    apush( gshapes, [
    {
        kind: CURVE,
        rgn: 'foldPoints',
        cpivots: (new Array(200)).fill({}).map( fp => ({
            pcolor: el.attention,
            initialR: 1,
            doPaintPname: false,
        })),
        //todm implement: this will remove code from
        //amode8captures,
        //flcs: 'solvable_orbit',
        //flcs: 'flcs--off-solvable_orbit',
    },
    {
        kind: CURVE,
        rgn: 'borbit',
        cssClass: 'hover-width',
        cpivots: [
            [540,341],
            [535,218],
            [485,179],
            [396,113],
            [300,127],
            [217,45],
            [51,211],
            [44,216],
            [22,314],
        ].map( medpos => ({
            pos         : medpos,
            pcolor      : el.given,
            letterAngle : 45,
            draggableX  : true,
            draggableY  : true,
            doPaintPname : false,
        })),
        initShape: (gshape, rgn)=>{

            // //\\ beizier pivots
            let cps = gshape.cpivots;
            let pivots_modelPos = cps.map( (cp,cpix) => {
                const rgPivot = rg[ rgn + '-' + cpix ];
                //sets up besier curve parameter:
                rgPivot.q = cpix / (cps.length-1);
                //model's rgPivot.pos is already done in "extender",
                //(breaks code, why? return rgPivot.pos;)
                return [ rgPivot.pos[0], rgPivot.pos[1] ];
            });
            //generates framework:
            //should be rg[rgn].bezio =
            const bezio = ssD.bezio =
                bezier.preparesOptimizedBezier( pivots_modelPos );
            bezio.pivotsPos = pivots_modelPos;
            ssD.initialPivots = nspaste( pivots_modelPos );
            //fixes small pivots and curve displacements,
            //todm why do they exist in the first place?
            stdMod.bp2cp();
            // \\// beizier pivots

            rg[rgn].bodyq2pos = ssD.bezio.fun;
            stdMod.init__orbit8graph( rgn );
            stdMod.init__curve_pivots_sliders();
            rg.A.pos = rg[ rgn + '-0' ].pos;
        },
    },
    {
        kind: CURVE,
        rgn: 'timearc',
        start_eval : 'rg.P.qminus',
        step_eval: '(rg.P.qplus - rg.P.qminus ) / 100',
        stepsCount : 101,
        gshape2svg : (gshape)=> {
            gshape.fun = rg.borbit.bodyq2pos;
            ssF.gcurve2svg( gshape );
        },
        fldo: 'solvable_orbit',
        cssClass: 'flcs--off-non-solvable_orbit hover-width',
        //low precedence svg-attribute style,
        //overriden with tp hover-width
        //strokeWidth: 33,
    },
    {
        //curve from A to Q
        //todm this is a redundant step, graphArray is already
        //built and can be used
        kind: CURVE,
        rgn: 'APQ',
        start: 0,
        step_eval: 'rg.P.qplus / 100',
        stepsCount: 101,
        gshape2svg: (gshape)=> {
            gshape.fun = rg.borbit.bodyq2pos,
            ssF.gcurve2svg( gshape );
        },
        fldo: 'solvable_orbit',
        //cssClass: 'flcs--off-non-solvable_orbit',
        cssClass: 'flcs--solvable_orbit',
    },
    {
        kind: 'not yet defined, until gshape2svg missed',
        rgn: 'curvatureCircle',
        cssClass: 'subessay--corollary3',
    }
    ]);
    //*************************************
    // \\// shapes
    //*************************************

    //*************************************
    // //\\ lines
    //*************************************
    apush( gshapes, [
    {
        //fdt
        kind: LINE,
        rgn: 'P,sagitta',
        pcolor : el.sagitta,
        vectorTipIx : 1,
        cssClass:
            'studystep--claim studystep--proof subessay--corollary1 '+
            'flcs--off-non-sagitta-dt',
    },
    {
        //fQR
        rgn: 'P,sagittaSTip',
        pcolor : el.sagitta,
        vectorTipIx : 1,
        cssClass:
            'subessay--corollary1 ' +
            'flcs--off-non-sagitta-ds',
    },
    {
        rgn: 'Q,rrminus',
        pcolor : el.sagitta,
        cssClass:
            'studystep--claim studystep--proof subessay--corollary1 '+
            'flcs--off-non-sagitta-dt',
    },
    {
        rgn:'SP',
        pcolor: el.distanceToCenter,
        //cssClass: 'flcs--off-non-solvable_orbit',
    },
    {
        rgn:'PV',
        pcolor : el.fQR,
        cssClass:
            'subessay--off-corollary5 '+
            'subessay--corollary3 subessay--corollary5',
    },
    {
        rgn: 'PR',
        pcolor : el.body,
        cssClass:
            'subessay--corollary1 subessay--corollary3 '+
            'flcs--off-non-sagitta-ds',
    },
    {
        rgn: 'SY',
        pcolor : el.proof,
        cssClass: 'subessay--corollary5 subessay--corollary3',
    },
    {
        rgn: 'QR',
        pcolor : el.fQR,
        cssClass:
            'subessay--corollary3 subessay--corollary1 '+
            'subessay--corollary5 ' +
            'studystep--off-addendum flcs--off-non-sagitta-ds',
    },
    {
        rgn: 'QP',
        pcolor: el.sagitta,
        cssClass: 'subessay--none',
    },
    {
        rgn: 'SQ',
        pcolor: el.proof,
        cssClass:
            'subessay--corollary1 flcs--off-non-sagitta-ds',
    },
    {
        rgn: 'QT',
        pcolor : el.fQR,
        cssClass:
            'subessay--corollary1 subessay--corollary5 ' +
            'flcs--off-non-sagitta-ds',
    },
    {
        rgn: 'PC',
        pcolor : el.curvature,
        cssClass: 'subessay--corollary3',
    },
    {
        rgn: 'PY',
        pcolor : el.body,
        cssClass: 'subessay--corollary3 subessay--corollary5',
    },
    {
        rgn: 'PZ',
        pcolor : el.body,
        cssClass:
            'subessay--corollary1 ' +
            'subessay--corollary3 subessay--corollary5',
    },
    {
        rgn: 'P,rrminus',
        pcolor : el.sagitta,
        cssClass: 'subessay--none',
    },
    {
        rgn: 'S,nonSolvableMark',
        pcolor: el.attention,
        undisplayAlways: true,
    },
    ]);
    //*************************************
    // \\// lines
    //*************************************

    //*************************************
    // //\\ points
    //*************************************
    apush( gshapes, [
    {
        kind: POINT,
        rgn: 'Q',
        pcolor : el.sagitta,
        letterAngle : 225,
        letterRotRadius : 40,
        draggableX  : true,
        draggableY  : true,
        cssClass:
            'flcs--sagitta-ds',
        conditionalDrag:
            'flcs--sagitta-ds',
        initShape: (gshape, rgn)=>{
            rg[rgn].acceptPos =
                ssF.creates_kepler_Q_acceptPos(rg.borbit);
        }
     },
     {
        rgn: 'S',
        pos: S,
        pcolor : el.force,
        letterAngle: -90,
        draggableX: true,
        draggableY: true,
        initialR: 5,
        initShape: (gshape, rgn)=>{
            rg[rgn].DRAGGEE_HALF_SIZE = 15;
            rg[rgn].acceptPos = newPos => {
                //does this for decorational purposes
                rg.borbit.rebuilds_orbit();
                //this permits an orbitrary move
                return true;
            }
        }
     },
     {
         rgn: 'A',
         pos: A,
         pcolor : el.given,
         cssClass: 'subessay--corollary5 subessay--corollary1',
     },
     {
        rgn: 'P',
        pcolor : el.body,
        letterAngle : 70,
        draggableX  : true,
        draggableY  : true,
        initialR    : 5,
        initShape: (gshape, rgn)=>{
            rg[rgn].acceptPos =
                ssF.creates_kepler_P_acceptPos(rg.borbit);
        }
     },
     {
        rgn: 'rrminus',
        caption: 'Q-',
        pcolor: el.sagitta,
        letterAngle: 225,
        letterRotRadius: 40,
        cssClass:
            'studystep--claim studystep--proof subessay--corollary1 '+
            'flcs--off-non-sagitta-dt',
        doPaintPname: false,
     },
     {
        rgn: 'sagitta',
        pcolor : el.sagitta,
        letterAngle : 240,
        letterRotRadius : 25,
        doPaintPname : false,
        undisplayAlways: true,
        cssClass:
            'studystep--claim studystep--proof subessay--corollary1 '+
            'flcs--off-non-sagitta-dt',
     },
     {
        //tip of sagitta-dt
        rgn: 'sagittaTip',
        posAlias: 'sagitta', //takes pos from sagitta
        caption : '<text><tspan>Q</tspan>' +
                  '<tspan style="font-size: 12px;">Δt</tspan>' +
                  '</text>',
        //note: dominant-baseline or baseline-shift may be good.
        /*
        //this should work also as of Dec, 2026.
        captionConf : [
            {
                caption: 'Q',
                x:0, //in font size units:
                y:0, //in font size units:
                fontSize: 25,
            },
            {
                caption: 'Δt',
                x:1.2,
                y:0.2,
                fontSize: 17,
            },
        ],
        */
        pcolor: el.fQR,
        letterAngle: -105,
        letterRotRadius: 35,
        doPaintPname: true,
        undisplayAlways: true,
        cssClass: 'tp-sagitta '+
            'studystep--proof subessay--corollary1 '+
            'flcs--off-non-sagitta-dt',
     },
     {
        //tip of sagitta along SP:
        rgn: 'sagittaSTip',
        caption : '<text><tspan>Q</tspan>' +
                  '<tspan style="font-size: 12px;">Δs</tspan>' +
                  '</text>',
        pcolor: el.fQR,
        letterAngle: 175,
        letterRotRadius: 60,
        doPaintPname: true,
        undisplayAlways: true,
        cssClass:
            'flcs--off-non-sagitta-ds '+
            'subessay--corollary1',
        gshape2svg: (gshape)=> {
            nspaste( rg.sagittaSTip.pos,
               mat.addV( rg.P.pos,
                mat.addV( rg.Q.pos, rg.R.pos, 1, -1 )));

        },
     },
     {
        rgn: 'QtimeDecor',
        undisplayAlways : true,
        pcolor : el.dtime,
        fontSize : 20,
        letterAngle : 225,
        letterShift : [10,0],
        letterRotRadius : 40,
        cssClass: 'tp-dtime studaystep--none',
     },
     {
         rgn: 'R',
         pcolor : el.fQR,
         letterAngle : 45,
         cssClass:
            'subessay--corollary1 subessay--corollary3 '+
            'subessay--corollary5 ' +
            'studystep--off-addendum flcs--off-non-sagitta-ds',
      },
      {
        rgn: 'T',
        pos: [0,0],
        pcolor : el.fQR,
        letterAngle : 180,
        cssClass:
            'subessay--corollary1 subessay--corollary5 ' +
            'flcs--off-non-sagitta-ds',
      },
      {
         rgn: 'Z',
         pos: [111111,111111],
         pcolor : el.body,
         letterAngle : 45,
         cssClass: 'subessay--corollary1',
      },
      {
         rgn: 'V',
         pos: S,
         pcolor : el.fQR,
         letterAngle : -45,
         cssClass:
            'subessay--corollary3',
      },
      //center of instant curvature circle
      {
         rgn: 'C',
         pos: [0,0], //will be calculated
         caption : 'Rc',
         pcolor : el.curvature,
         letterAngle : -45,
         cssClass: 'subessay--corollary3',
      },
      {
         rgn: 'Y',
         pcolor : el.proof,
         letterAngle : 80,
         cssClass: 'subessay--corollary3 subessay--corollary5',
      },
      {
         rgn: 'nonSolvableMark' ,
         pos: [0,0], //will be calculated
         //caption : '<text><tspan>Orbits are disconnected '+
         //          'where curve`s</tspan>' +
         //          '<tspan>tangent passes through center '+
         //          'of force.</tspan></text>',
         fontSize : '25',
         undisplayAlways : true,
         pcolor: el.attention,
         letterAngle : 0,
         captionConf : [
            {
                caption:
                    'Adjacent orbits are unrelated where curve`s',
                x:0, //in font size units:
                y:0, //in font size units:
            },
            {
                caption: 'tangent passes through center of force.',
                x:0,
                y:0.7,
            }
         ],
      }
    ]);
    //*************************************
    // \\// points
    //*************************************
}
})();
