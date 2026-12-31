(function(){
const { nspaste, capture, toreg, sDomF, ssF, stdMod, amode, rg,
        ssD, CONST_MODEL, sconf, } =
        window.b$l.atree({ ssFList : { amode2rgstate, }, });
return;


///runs inside "subessay launch" which in turn runs after
///"init model parameters"
function amode2rgstate( captured ){
    const { studystep, aspect, subessay } = amode;
    //todom sort out why this is commented out,
    // toreg( 'sForSagitta' )( 'val', sconf.sForSagitta_valQ );
    // nspaste( rg.P.pos, rg.borbit.bodyq2pos( sconf.PparT ));

    //won't work in study model
    //because is overriden in in_subessay_launch____amode2lemma by
    //sconf.rgShapesVisible


    //todo did not check:
    ssF.flcs_toggle_yes8no( 'dt', false );
    ssF.flcs_toggle_yes8no( 'ds', true );
    ssF.flcs_toggle_yes8no( 'dq', false );
    ssD.FREEv = CONST_MODEL.FREEs;
    ssF.builds_sagitta8fQR( rg.borbit );
    ssF.builds_orbGraphData( rg.borbit );



    rg.S.pos[0] = 0;
    rg.S.pos[1] = 0;

    //=====================================================
    // //\\ alternates for addendum
    //=====================================================
    var isAdden = aspect === 'addendum';
    rg.S.undisplayAlways = !isAdden;
    rg.S.doPaintPname = isAdden;
    //=====================================================
    // \\// alternates for addendum
    //=====================================================
    return captured;
}
})();