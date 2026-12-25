(function () {
const {
    sn, has,
    stdMod, fconf, sconf, ssF,
} = window.b$l.apptree({ ssFExportList: { init_conf } });
sn('linesArray', sconf, []);
return;


function init_conf() {
    //----------------------------------
    // //\\ picture points medpos
    //----------------------------------
    sconf.pictureWidth = 687;
    sconf.pictureHeight = 657;
    sconf.controlsScale = (sconf.pictureWidth + sconf.pictureHeight)
                          / sconf.standardSvgSize

    //----------------------------------
    // //\\ app view parameters
    //      ,in svg or media space,
    //----------------------------------
    const activeAreaOffsetOnPictureY = 0;
    //  lemma-model coordinate y
    //  -1 if it goes in opposite-to-screen
    //      direction starting from
    //      modorInPicY
    //  1  codirectional with the screen
    //     which means from screen-top to
    //      screen bottom
    sconf.MONITOR_Y_FLIP = -1;
    sconf.pictureActiveArea = 611 - activeAreaOffsetOnPictureY;

    sconf.originX_onPicture = 47; //28
    //todm duplication?
    sconf.modorInPicX = sconf.originX_onPicture;

    //done in picture-system y-coord:
    //(pic.bottom-y=+picHeight)
    sconf.originY_onPicture = activeAreaOffsetOnPictureY +
        (sconf.MONITOR_Y_FLIP === -1 ? sconf.pictureActiveArea : 0);
    //todm duplic?
    sconf.modorInPicY = sconf.originY_onPicture;
    //----------------------------------
    // \\// app view parameters
    //----------------------------------
    const medposA = [531, 613];
    const medposB = [582, 425];
    //----------------------------------
    // \\// picture points medpos
    //----------------------------------

    //----------------------------------------------------
    // //\\  prepares sconf data holder
    //----------------------------------------------------
    const initialTimieStep = sconf.initialTimieStep;
    const dtMin = 0.08;
    const stepsRange = 14;
    const timeRange = stepsRange*initialTimieStep;
    const numberOfManyBases = stepsRange*2;
    const timeStepOfManyBases = initialTimieStep/4;
    const unitlessMinTime = 1.000001;

    fconf.DRAGGER_TOLERANCE = 10; // distance where crosshair appears
    //affects drag hanldes in p1
    sconf.pointDecoration.r = Math.floor(5 * sconf.controlsScale);
    Object.assign(sconf, {
        //======================================
        // //\\ does shape GUI
        //======================================
        hover_width: Math.max(10, Math.floor(7*sconf.controlsScale/1.6)),
        //this collaborates with impulse line-segment, we are afraide to
        //keep this "undefined",
        nonhover_width: 5,

        GENERIC_SLIDER_HEIGHT_Y: 30,
        SLIDER_TEXT_POZ_Y_FACTOR: 0.7,

        default_tp_lightness: 30,
        mediaBgImage: "../js/img/b1s2p1t1.png",
        //======================================
        // \\//does shape GUI
        //======================================

        FIRST_POINT_LABELS_DISPLAY_LIMIT: 1000, //to hide gracefully: was: 1.2

        //----------------
        // //\\ math model
        //----------------
        force: [
            //[ -2, 3.9 ], //apparently, the first number is a power n for f=Ar^n
            //f=kr^n
            [-2,                      //=n
                1.95 / initialTimieStep / initialTimieStep //=k
            ],
        ],

        //for T2.Cor2: accelerating areas:
        tangentialForcePerCentripetal_fraction: 0.4,

        dtMin,
        numberOfManyBases,
        timeStepOfManyBases,
        timeRange,
        unitlessMinTime,
        //----------------
        // \\// math model
        //----------------
    });
    //----------------------------------------------------
    // \\// prepares sconf data holder
    //----------------------------------------------------

    //----------------------------------
    // //\\ mod2inn_scale and speed v0
    //----------------------------------
    {
        const mp = sconf.modelPoints = {};
        const uu = [medposB[0] - medposA[0], medposB[1] - medposA[1]];
        const u2 = uu[0]*uu[0] + uu[1]*uu[1];
        const u = Math.sqrt(u2);
        sconf.mod2inn_scale = u; //initial unit
        const inn2mod_scale = 1/sconf.mod2inn_scale;
        mp.v0 = [
            uu[0]*inn2mod_scale / sconf.initialTimieStep,
            uu[1]*inn2mod_scale / sconf.initialTimieStep *
                sconf.MONITOR_Y_FLIP
        ];
    }
    //----------------------------------
    // \\// mod2inn_scale and speed v0
    //----------------------------------

    //this comes from theorem P2; this does not exist in P1;
    if (has(ssF, 'init_conf_addon')) {
        ssF.init_conf_addon();
    } else {
        ssF.makesProfessorsCaptureFootnotes();
    }
    stdMod.sconf_points8lines();
    ssF.sets_A_v_forces_sliders();
}
})();
