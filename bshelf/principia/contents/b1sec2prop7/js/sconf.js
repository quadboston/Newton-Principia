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
    //sf.DO_THROTTLE_MEDIA_UPCREATE = true;

    //***************************************************************
    // //\\ original picture dimensions for svg scene
    //***************************************************************
    //for real picture if diagram's picture is supplied or
    //for graphical-media work-area if not supplied:
    sf.medWidth = 892;
    sf.medHeight = 840;

    //to comply standard layout, one must add these 2 lines:
    let medsize = sf.medWidth + sf.medHeight;
    let medsizeScale = medsize / sf.medsize_standard

    let A = [785, 441];
    let V = [64, 462 ];
    let S = [207, 403];
    let P = [693, 213];
    //let Q = [646.0, 168.0 ]; set by Dt0 or Dq0

    let C;
    let RR;
    {
        const ww1 = A[0]-V[0];
        RR = ww1*ww1;
        const ww2 = A[1]-V[1];
        RR += ww2*ww2;
        RR = Math.sqrt( RR ) / 2;
        C = [ V[0] + ww1/2, V[1] + ww2/2, ];
    }

    sf.medposOfModOrigin_x = C[0]; //for model's axis x
    sf.medposOfModOrigin_y = C[1]; //for model's axis y

    //model's spacial unit expressed in pixels of the picture:
    //vital to set to non-0 value
    sf.mod2med = RR;

    sf.prop7R = 1;
    sf.prop7Center = [ 0, 0 ];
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
    // \\// GUI cosmetics
    //***************************************************************

    //******************************************
    // //\\ model principals parameters
    //******************************************
    sf.curve = stripp({
        qSTART: 0,
        qEND: 2*Math.PI,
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
    sf.FREEv = CONST_MODEL.FREEt;
    const FT = sf.FREEv === CONST_MODEL.FREEt
    //todm
    sf.DQ_SLIDER_MAX = FT ? null : 0,5; //0.69;
    sf.DT_SLIDER_MAX = FT ? 0.15 : null;

    //intervals of dt or dq to construct an arc for
    //fQR or sagitta,
    if( FT ){
        sf.Dt0 = 0.14;
    } else {
        sf.Dq0 = 0.36;
    }
    sf.CURVE_REVOLVES = true; //true for cyclic orbit
    sf.ADDENDUM_NORM_BY_MIN = true;

    sf.DT_FRACTION_OF_T_RANGE_MAX = 0.23;
    sf.qPOINTS = 1600;
    sf.tPOINTS = 1600;
    sf.sPOINTS = 1600;
    sf.gPOINTS = 200;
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
        //usually, bP is context of "plane-cureve-derivatives"
        { label:'1/r⁵',
            fun:(bP) => { const r2 = bP.r2;  return 1/(r2*r2*bP.r);},
            //t// cssclass : 'tp-context tostroke',
        },
        { label:'1/r²',
          fun:(bP) => 1/bP.r2,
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
          rgn : 'borbit',
          initShape: (gs)=>{
            const rgX = rg[gs.rgn];
            rgX.tStart = sf.curve.qSTART;
            rgX.tEnd = sf.curve.qEND;
            rgX.stepsCount =  sf.qPOINTS-1;
            const R = sf.prop7R;
            const center = sf.prop7Center;
            rgX.bodyq2pos = function ( q ){
                return [
                    R*Math.cos( q ) + center[0],
                    R*Math.sin( q ) + center[1],
                ];
            }
            rgX.q2ix = 1/(rgX.tEnd-rgX.tStart)*(sf.qPOINTS-1);
            sf.rgPq = stdMod.pos2q(rg.P.pos);
            stdMod.init__orbit8graph( gs.rgn );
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
        cssClass: 'studystep--none flcs--solvable_orbit',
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
        kind: LINE,
        rgn: 'P,sagitta',
        pcolor : el.sagitta,
        vectorTipIx : 1,
        cssClass:
            'flcs--off-non-solvable_orbit '+
            'studystep--none '+
            'flcs--off-non-sagitta-dt',
    },
    {
        rgn: 'P,sagittaSTip',
        pcolor : el.sagitta,
        vectorTipIx : 1,
        cssClass:
            'flcs--off-non-solvable_orbit '+
            'studystep--none '+
            'flcs--off-non-sagitta-dt',
    },
    {
        rgn: 'Q,rrminus',
        pcolor : el.sagitta,
        cssClass:
            'studystep--none '+
            'flcs--off-non-solvable_orbit '+
            'flcs--off-non-sagitta-dt',
    },
    {
        rgn:'SP',
        pcolor: el.distanceToCenter,
        cssClass: 'flcs--off-non-solvable_orbit',
    },
    {
        rgn:'PV',
        pcolor : el.fQR,
        cssClass:
            'studystep--proof '+
            'subessay--corollary2',
    },
    {
        rgn: 'PR',
        pcolor : el.body,
        cssClass:
            'flcs--off-non-solvable_orbit '+
            'studystep--proof '+
            'flcs--off-non-sagitta-dt',
    },
    {
        rgn: 'SY',
        pcolor : el.fQR,
        cssClass: 'subessay--another-solution',
    },
    {
        rgn: 'QR',
        pcolor : el.fQR,
        cssClass:
            'flcs--off-non-solvable_orbit '+
            'studystep--proof flcs--off-non-sagitta-dt',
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
            'flcs--off-non-solvable_orbit '+
            'studystep--none flcs--off-non-sagitta-dt',
    },
    {
        rgn: 'QT',
        pcolor : el.fQR,
        cssClass:
            'flcs--off-non-solvable_orbit '+
            'subessay--solution ' +
            'flcs--off-non-sagitta-dt',
    },
    {
        rgn: 'PT',
        pcolor : el.fQR,
        cssClass:
            'flcs--off-non-solvable_orbit '+
            'subessay--solution ' +
            'flcs--off-non-sagitta-dt',
    },
    {
        rgn: 'PC',
        pcolor : el.curvature,
        cssClass: 'subessay--none',
    },
    {
        rgn: 'PY',
        pcolor : el.body,
        cssClass: 'subessay--another-solution',
    },
    {
        rgn: 'PZ',
        pcolor : el.body,
        cssClass:
            'subessay--solution ' +
            'flcs--off-non-sagitta-dt',
    },
    {   rgn: 'ZQ', pcolor : el.fQR,
                cssClass: 'subessay--solution',
    },
    {   rgn: 'RL', pcolor : el.fQR,
              cssClass: 'subessay--solution aspect--addendum',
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
    // //\\ another solution
    {
        rgn: 'AV',
        pcolor: el.fQR,
        cssClass: 'studystep--proof subessay--corollary2 ' +
                  'aspect--addendum',
    },
    {   rgn: 'AP',
        pcolor : el.fQR,
        cssClass: 'studystep--proof aspect--addendum',
    },
    // \\// another solution

    // //\\ col2
    {
        rgn: 'Rcol2,P', pcolor : el.fQR,
        cssClass: 'subessay--corollary2 subessay--corollary3',
    },
    {
        rgn: 'Rcol2,Tcol2', pcolor : el.fQR,
        cssClass: 'subessay--corollary2',
    },
    {
        rgn: 'P,Tcol2', pcolor : el.fQR,
        cssClass: 'subessay--corollary2',
    },
    {
        rgn: 'Tcol2,V', pcolor : el.fQR,
        cssClass: 'subessay--corollary2',
    },
    {
        rgn: 'Gcol2,S',
        pcolor : el.fQR,
        cssClass: 'subessay--corollary2 subessay--corollary3',
    },
    {   rgn: 'Gcol2,P', pcolor : el.fQR,
        cssClass: 'subessay--corollary2 subessay--corollary3',
    },
    // \\// col2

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
        //pos: Q,
        pcolor : el.sagitta,
        letterAngle : 225,
        letterRotRadius : 40,
        draggableX  : true,
        draggableY  : true,
        cssClass:
            'subessay--solution ' +
            'flcs--off-non-solvable_orbit '+
            'flcs--off-non-sagitta-dt',
        conditionalDrag:
            'flcs--sagitta-dt',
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
         cssClass: 'studystep--proof subessay--corollary2',
     },
     {
        rgn: 'P',
        pos: P,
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
            'flcs--off-non-solvable_orbit '+
            'studystep--none '+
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
            'studystep--none '+
            'flcs--off-non-solvable_orbit flcs--off-non-sagitta-dt',
     },
     {
        //todom why do we have two tips,
        //rg.sagitta and rg.sagittaTip?
        rgn: 'sagittaTip',
        posAlias: 'sagitta', //takes pos from sagitta
        caption: 'Qₘ',
        pcolor: el.fQR,
        letterAngle: -105,
        letterRotRadius: 35,
        doPaintPname: true,
        undisplayAlways: true,
        cssClass: 'tp-sagitta '+
            'flcs--off-non-solvable_orbit '+
            'studystep--none '+
            'flcs--off-non-sagitta-dt',
     },
     {
        rgn: 'sagittaSTip',
        caption: 'Qₛ',
        pcolor: el.fQR,
        letterAngle: 160,
        letterRotRadius: 45,
        doPaintPname: true,
        undisplayAlways: true,
        cssClass: 'tp-sagitta '+
            'flcs--off-non-solvable_orbit '+
            'flcs--off-non-sagitta-dt '+
            'studystep--none',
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
        //cssClass: 'tp-dtime flcs--off-non-solvable_orbit ' +
        //    'studystep--off-claim flcs--off-non-sagitta-dt',
        cssClass: 'tp-dtime studaystep--none',
     },
     {
         rgn: 'R',
         pcolor : el.fQR,
         letterAngle : 45,
         cssClass:
            'flcs--off-non-solvable_orbit '+
            'subessay--solution ' +
            'studystep--off-addendum flcs--off-non-sagitta-dt',
      },
      {
        rgn: 'T',
        pos: [0,0],
        pcolor : el.fQR,
        letterAngle : 180,
        cssClass:
            'flcs--off-non-solvable_orbit '+
            'subessay--solution ' +
            'flcs--off-non-sagitta-dt',
      },
      {
         rgn: 'Z',
         pos: [111111,111111],
         pcolor : el.body,
         letterAngle : 45,
         cssClass:
            'subessay--solution ' +
            'flcs--off-non-sagitta-dt',
      },
      {
         rgn: 'V',
         pos: S,
         pcolor : el.fQR,
         letterAngle : -45,
         cssClass:
            'studystep--proof subessay--corollary1 '+
            'subessay--corollary2',
      },
      //center of instant curvature circle
      {
         rgn: 'C',
         pos: [0,0], //will be calculated
         caption : 'Rc',
         pcolor : el.curvature,
         letterAngle : -45,
         cssClass: 'studystep--claim studystep--proof',
      },
      {
         rgn: 'Y',
         pcolor : el.body,
         letterAngle : 80,
         cssClass: 'subessay--another-solution',
      },
      {
         rgn: 'L',
         pcolor : el.fQR,
         letterAngle : -45,
         cssClass: 'subessay--solution aspect--addendum',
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
      },


    //col2
    {
        rgn: 'Tcol2',
        caption : 'T',
        pcolor : el.fQR,
        letterAngle : -45,
        cssClass: 'subessay--corollary2',
    },
    {
        rgn: 'Rcol2',
        ////for corollary2, second center of force
        caption : 'R',
        pcolor : el.curvature,
        letterAngle : -45,
        draggableX  : true,
        draggableY  : true,
        cssClass: 'subessay--corollary2 subessay--corollary3',
    },
    {
        rgn: 'Gcol2',
        caption : 'G',
        pcolor : el.fQR,
        letterAngle : -45,
        cssClass: 'subessay--corollary2 subessay--corollary3',
    },

    ]);
    //*************************************
    // \\// points
    //*************************************
}
})();
