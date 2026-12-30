// For application, creates and exports namespace tree
// variables ("placeholders") and useful functions.
(function () {
    var nsvars = window.b$l.nstree();
    var { ns, sn, } = nsvars;
    ns.apptree      = apptree;
    var engCssMs    = sn('engCssMs');
    var fapp        = sn('fapp');
    var fconf       = sn('fconf', fapp);

    //lemma-independent lemma-subapplication (aka lemma-class-functions in Java)
    //this layer, ss, should be invisible in lemmas, but
    //this invisibility is not yet done in many praxis sites,
    var ss          = sn('ss', fapp);   //todm remove ss later
    var ssF         = sn('ssFunctions', ss);
    var ssD         = sn('ssData', ss);

    var rgtools     = sn('tools', ssD);
    var topicColors_repo = sn('fixed-colors', ssD);
    var topicColors_repo_camel2col = sn('fixed-colors-original-id', ssD);
    var wrkwin      = sn('wrkwin', ssD); //work window
    var essays      = sn('essays', ssD);
    var capture     = sn('capture', ssD);
    var topicStyles = sn('topicStyles', ssD);
    var topicLinksByConfig = sn('topicLinksByConfig', ssD);
    var topicLinks  = sn('topicLinks', ssD, []);

    //lemma-dependent lemma-subapplication (aka lemma-class-instance functions in Java)
    var sapp        = sn('sapp');
    var stdMod      = sn('stdMod', sapp);
    var sDomF       = sn('dfunctions', sapp);
    var sDomN       = sn('dnative', sapp);
    var sData       = sn('sappDat', sapp);
    var amode       = sapp.mode = {};

    var sconf       = sn('sconf', fconf);
    var originalPoints = sn('originalPoints', sconf);

    var srg_modules = sn('srg_modules', sapp);

    //site-wide user options
    var userOptions = sn('userOptions', fapp);
    setsEngineDefaults();
    let ret = null;
    return;


    function setsEngineDefaults() {
        //these are pre-professorscripts values: at engine level
        amode.logic_phase = '';
        amode.aspect = '';
        amode.subessay = '';
        //todm: poor? name: to be "amode.stdmod" //study model
    }

    ///be aware, this function executes multiple times, so any
    ///"global external" calculations will be done multiple times,
    function apptree({
        //optional variables
        setModule,
        stdModExportList,
        ssFExportList,   //removes need to import var ssF into calling module
        sDomFExportList,
    }) {
        ssFExportList && Object.assign(ssF, ssFExportList);

        //-------------------------------------------------------------
        // //\\ module and s ubmodel sugar
        //-------------------------------------------------------------
        //:advances modules registry
        var mCount      = sn('modulesCount', sapp);
        mCount.count    = mCount.count ? mCount.count + 1 : 1;

        srg_modules[mCount.count] = () => {
            if (setModule) {
                setModule();
            }
            //todm: why this code is delayes to srg_modules?
            if (stdModExportList) {
                Object.assign(stdMod, stdModExportList);

                ///if "model_upcreate" does exist in the list, then
                ///"model8media_upcreate" is created
                if (ns.has(stdModExportList, 'model_upcreate')) {
                    stdMod.model8media_upcreate = () => {
                        //called once on page load and again any
                        //time the model/data changes
                        stdMod.model_upcreate();
                        stdMod.media_upcreate();
                    }
                }
            }
            //==========================================================
            //the minor advantage of these is that client-modules do not
            //have to import an extra var sDomF,
            sDomFExportList && Object.assign(sDomF, sDomFExportList);
            //==========================================================
        };
        //-------------------------------------------------------------
        // \\// module and s ubmodel sugar
        //-------------------------------------------------------------

        //-------------------------------------------------------------
        // //\\ output
        //-------------------------------------------------------------
        if (ret !== null) return ret;
        Object.assign(nsvars, {
            engCssMs,
            ssF,
            ssD, topicColors_repo, topicColors_repo_camel2col,
            originalPoints,
            rg: sapp.rg,
            topos: sapp.topos,
            toreg: sapp.toreg,

            rgtools, wrkwin, essays,

            capture,
            topicStyles,
            topicLinksByConfig,
            topicLinks,

            sapp,
            amode,
            sDomN,
            sDomF,
            sData,

            srg_modules,

            userOptions,

            stdMod,
        });
        ret = nsvars;
        //-------------------------------------------------------------
        // \\// output
        //-------------------------------------------------------------
        return ret;
    }
})();
