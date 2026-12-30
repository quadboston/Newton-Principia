//registry is used for study-model-elements or media-model-elements
(function () {
    var { sn } = window.b$l.nstree();
    var sapp   = sn('sapp');
    var rg     = sn('rg', sapp);
    sapp.toreg = toreg;
    sapp.topos = topos; // legacy specific case of property "pos"
    return;


    ///================================================
    /// //\\ creates or updates registry rg entry
    ///================================================
    ///constructed function
    ///     generates/reuses rg[ kname ],
    ///     assigns val to rg[ kname ].pos,
    ///     returns val
    function topos(kname, val) {
        rg[kname] = rg.hasOwnProperty(kname) ?
            rg[kname] :
            {
                rgId: kname,
            };
        return (rg[kname].pos = val);
    }


    ///creates or updates registered umbrella-object rg[id] and its properties
    ///hopefully more useful: allows chained assignments
    /*
        var registry_object = toreg( 'myid' )
            ( mykey2,    myval2 )
            ( mykey3,    myval3 )
            ({
                mykey4 : myval4,
                mykey5 : myval5,
            })

            //alternatevely returns umbrella-object, rg[ id ]
            ();
            //alternatively returns a specific property
            ('mykey4'); //returns myval4
    */
    function toreg(id) {
        rg[id] = rg.hasOwnProperty(id) ? rg[id] : { rgId: id, };
        return updateMe;

        function updateMe(key, val) {
            switch (arguments.length) {
                case 0: return rg[id];
                case 1:
                        if (typeof key === 'string') return rg[id][key]; //returns value
                        ////otherwise, keeps chain going
                        Object.assign(rg[id], key);
                        return updateMe;
                case 2:
                        rg[id][key] = val;
                        return updateMe;
            }
        };
    }
    ///================================================
    /// \\// creates or updates registry rg entry
    ///================================================
})();
