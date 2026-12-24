(function () {
    var {
        sn, haz,
        sconf, ssF, rg, toreg,
    } = window.b$l.apptree({
        ssFExportList: {
            upcreate__pars2rgShape,
            declareGeomtric,
        },
    });
    return;


    ///declares whirl (do call it modShape?)
    ///for model and simulation/user scenario;
    ///               not for view for media and GUI;
    ///whirl is geometrical-shape-in-model: point, line, ...
    ///we don't want to call them "shape" because it collides with word "shape" in svg
    ///which is GUI-geometrical shape - visula representation thing;
    function upcreate__pars2rgShape({ pname, pos, }) {
        var rgX = toreg(pname)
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
        var rgX = haz(rg, pname);
        if (rgX) {
            ////rgX does already exist
            var rgpos = haz(rgX, 'pos');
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
