(function () {
    const {
        ns, sn,
        ssF, sDomF, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            paintsCurve,
        },
    });
    return;


    ///********************************************************
    ///paints model-function on media
    ///********************************************************
    function paintsCurve({
        mmedia,     //where to attach: usually = stdMod.mmedia


        //fun is a function in model space for t,x,y
        // t |-> y
        // or
        // t |-> [x,y]
        //for example, //ssD.repoConf[0].fun
        fun,

        //--------------------------------------------------------------------------
        // //\\ optional args
        //--------------------------------------------------------------------------
        //interdependent
        rgName,     //'curve-AB', optional
        pointsName, //'AB', optional, used if rgName, pointA and pointB are omitted


        //interdependent
        //todm      add tp-both-curves in call, don't make "tp-both-curves" automatic
        addedCssClass,   //optional, overrides tp-..rgName

        pointA,     //has pos[0] which is a start value for independent var t
        pointB,     //has pos[1] which infers an end value and step for var t

        magnitude,  //scale, optional

        addToStepCount,     //see descr. in nssvg.curve

        stepsCount, //optional
        start,      //existence is a flag
            step,

        //--------------------------------------------------------------------------
        // \\// optional args
        //--------------------------------------------------------------------------
    }) {
        //-----------------------------------------------------------------
        // //\\ model-function to media-function conversion
        //-----------------------------------------------------------------
        //todm: replace "magnitude || 1 " with "magnitude"
        //      bs already inside the fun ...
        var mediaFunction   = modFun2innFun(fun, magnitude || 1);
        //-----------------------------------------------------------------
        // \\// model-function to media-function conversion
        //-----------------------------------------------------------------


        //-----------------------------------------------------------------
        // //\\ rgName, pointA,B, start, step, tp-class
        //-----------------------------------------------------------------
        stepsCount = stepsCount || 85;
        if (pointA && pointB) {
            rgName              = rgName || 'arc-' + pointA.pname + pointB.pname;
        } else {
            rgName              = rgName || 'curve-' + pointsName;
            if (pointsName) {
                var splitted        = pointsName.split(pointsName.indexOf(',') > -1 ? ',' : '');
                if (ns.h(rg, splitted[0]) && ns.h(rg, splitted[1])) {
                    pointA          = rg[splitted[0]];
                    pointB          = rg[splitted[1]];
                }
            }
        }
        if (!start && start !== 0) {
            var start           = pointA.pos[0];
            var step            = (pointB.pos[0] - start) / stepsCount;
        }
        addedCssClass = sDomF.toCssIdentifier(addedCssClass || 'tp-' + rgName);
        //-----------------------------------------------------------------
        // \\// rgName, pointA,B, start, step, tp-class
        //-----------------------------------------------------------------


        //====================================================
        // //\\ registers and paints to svg
        //====================================================
        //this curve registry item
        var rgX = sn(rgName, rg);
        ns.svg.curve({
            rgX,
            stepsCount,
            addToStepCount,
            start,
            step,
            curve: mediaFunction,
            stroke: sDomF.getFixedColor(rgName),
            "stroke-width": 2,
            svgel: rgX.svgel,
            dontClose: true,
            parent: mmedia,
        });
        rgX.svgel$
            .toggleClass('undisplay', ns.haz(rgX, 'undisplay'))
            .addClass('tostroke thickable ' + addedCssClass);
        //====================================================
        // \\// registers and paints to svg
        //====================================================
        return rgX;
    }


    ///converts model-function to media-function
    ///returns not a primitive value but
    ///"function: model-var-x |-> media-inner-point [x,y]"
    function modFun2innFun(
        fun,        //model function: returns either value y(x) or point [x,y(x)]
        magnitude,  //scales graph [x,f(x)]
    ) {
        magnitude = magnitude || 1;
        return function (x) {
            var point = fun(x);
            if (typeof point === 'object') {
                var [xx, yy] = point;
            } else {
                var xx = x;
                var yy = point;
            }
            var res = ssF.mod2inn([xx*magnitude, yy*magnitude]);
            return res;
        }
    }
})();
