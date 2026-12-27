(function(){
const {
    sDomF, ssF, amode, ssD, rg, CONST_MODEL, sf,
} = window.b$l.atree({ ssFList: {
    amode2rgstate
}});
return;


function amode2rgstate( captured ){
    //-------------------------------
    // //\\ dt,ds and visibility
    //-------------------------------
    //defaults
    ssF.flcs_toggle_yes8no( 'dt', true );
    ssF.flcs_toggle_yes8no( 'ds', false );
    ssF.flcs_toggle_yes8no( 'dq', false );
    ssD.FREEv = CONST_MODEL.FREEt;
    if( amode.studystep === 'corollary' ){
        ssD.FREEv = CONST_MODEL.FREEs;
        ssF.flcs_toggle_yes8no( 'ds', true );
        if( amode.subessay !== 'corollary1' ){
            ssF.flcs_toggle_yes8no( 'dt', false );
        }
    }
    ssF.builds_sagitta8fQR( rg.borbit );
    ssF.builds_orbGraphData( rg.borbit );
    //-------------------------------
    // \\// dt,ds and visibility
    //-------------------------------

    var { studystep, aspect, subessay } = amode;
    rg.foldPoints.cpivots.forEach( (fp,ppix) => {
        fp.rgShape.undisplay = true;
    });
    return captured;
}
})();