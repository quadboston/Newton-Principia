(function(){
const {
    nspaste, sDomF, ssF, ssD, amode, stdMod, rg, CONST_MODEL,
} = window.b$l.atree({ ssFList: {
    amode2rgstate
}});
return;


function amode2rgstate( captured ){
    var { studystep, aspect, subessay } = amode;

    //todo did not check:
    ssF.flcs_toggle_yes8no( 'dt', false );
    ssF.flcs_toggle_yes8no( 'ds', true );
    ssF.flcs_toggle_yes8no( 'dq', false );
    ssD.FREEv = CONST_MODEL.FREEs;
    ssF.builds_sagitta8fQR( rg.borbit );
    ssF.builds_orbGraphData( rg.borbit );



    rg.foldPoints.cpivots.forEach( (fp,ppix) => {
        fp.rgShape.undisplay = true;
    });
    if( subessay === 'corollary2' || subessay === 'corollary3' ){
        sDomF.shows_book_picture( !'doUndetected' );
        /*
         this thing is dynamic
        nspaste( rg.A.pos, rg.borbit.bodyq2pos(
            -0.5, //chosen value for A
        ));
        */

        /*
        todo
        const rgPq = 0.5; //chosen value for P
        rg.P.qix = Math.floor( rgPq * rg.borbit.q2ix );
        //nspaste( rg.P.pos, rg.borbit.bodyq2pos(rgPq));
        ccc( 'cor 2,3: rg.P.qix='+rg.P.qix +
            ' kernel=rgPq='+rgPq.toFixed(4) );
        */

        var Ss = Math.PI * 1.2;
        var S = rg.borbit.bodyq2pos( Ss );
        rg.S.pos[0] = S[0]*0.4;
        rg.S.pos[1] = S[1]*0.4;

        var Rcol2_s = Math.PI * 0.75;
        var Rcol2 = rg.borbit.bodyq2pos( Rcol2_s );
        rg.Rcol2.pos[0] = Rcol2[0]*0.4;
        rg.Rcol2.pos[1] = rg.P.pos[1]; //Rcol2[1]*0.4;

    } else {
        nspaste( rg.A.pos,
            [-0.6030729600066013, 0.13447833820836858] //Book's value
        );
        nspaste( rg.S.pos,
            [-0.6030729600066013, 0.13447833820836858] //Book's value
        );

        /*
        todo
        const rgPq = 0.7262954; // Book's value for P
        rg.P.qix = Math.floor( rgPq * rg.borbit.q2ix );
        ccc( 'non cor: rg.P.qix='+rg.P.qix +
            ' kernel=rgPq='+rgPq.toFixed(4) );
        */

        //nspaste( rg.P.pos, rg.borbit.bodyq2pos(rgPq));
        // setsCoroll2( !'yes0not' );
        if( subessay === 'corollary1' ) {
            //this setting
            //      nspaste( rg.S.pos, [-0.9997779468574, -0.0210731450212] );
            //has non-resolved problem for norming by fmax,
            //apparently force -> oo and disappears from the graph,
            //when placing S to close to the circle,
            //we partially solve it by making the S close to the circle,
            nspaste( rg.S.pos, [-0.97, -0.16] );
        }
        sDomF.shows_book_picture( subessay !== 'corollary1' );
    }
    //S.pos may be changed, but
    //there is no automated rebuild, except sliders, so do it here
    //todm redundant thing, we need only force-center related
    //auxilary parameters update, no need to update trajectory:
    rg.borbit.rebuilds_orbit();
    //todom what is this? stdMod.curveIsSolvable();

    return captured;
}
})();
