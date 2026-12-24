(function () {
    const {
        ns, sn,
        ssF, sDomF, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            drawsCurve,
        },
    });
    return;


    ///********************************************************
    ///paints model-function on media
    ///********************************************************
    function drawsCurve({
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
        name,     //'curve-AB', optional
        pointsName, //'AB', optional, used if name, pointA and pointB are omitted


        //interdependent
        //todm      add tp-both-curves in call, don't make "tp-both-curves" automatic
        cssClass,   //optional, overrides tp-..name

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
        const mediaFunction   = toMediaFunction(fun, magnitude || 1);
        //-----------------------------------------------------------------
        // \\// model-function to media-function conversion
        //-----------------------------------------------------------------


        //-----------------------------------------------------------------
        // //\\ name, pointA,B, start, step, tp-class
        //-----------------------------------------------------------------
        stepsCount = stepsCount || 85;
        if (pointA && pointB) {
            name              = name || 'arc-' + pointA.pname + pointB.pname;
        } else {
            name              = name || 'curve-' + pointsName;
            if (pointsName) {
                const splitted        = pointsName.split(pointsName.indexOf(',') > -1 ? ',' : '');
                if (ns.h(rg, splitted[0]) && ns.h(rg, splitted[1])) {
                    pointA          = rg[splitted[0]];
                    pointB          = rg[splitted[1]];
                }
            }
        }
        if (!start && start !== 0) {
            start           = pointA.pos[0];
            step            = (pointB.pos[0] - start) / stepsCount;
        }
        cssClass = sDomF.toCssIdentifier(cssClass || 'tp-' + name);
        //-----------------------------------------------------------------
        // \\// name, pointA,B, start, step, tp-class
        //-----------------------------------------------------------------


        //====================================================
        // //\\ registers and paints to svg
        //====================================================
        //this curve registry item
        const curve = sn(name, rg);
        ns.svg.curve({
            rgX: curve,
            stepsCount,
            addToStepCount,
            start,
            step,
            curve: mediaFunction,
            stroke: sDomF.getFixedColor(name),
            "stroke-width": 2,
            svgel: curve.svgel,
            dontClose: true,
            parent: mmedia,
        });
        curve.svgel$
            .toggleClass('undisplay', ns.haz(curve, 'undisplay'))
            .addClass('tostroke thickable ' + cssClass);
        //====================================================
        // \\// registers and paints to svg
        //====================================================
        return curve;
    }


    ///converts model-function to media-function
    ///returns not a primitive value but
    ///"function: model-var-x |-> media-inner-point [x,y]"
    function toMediaFunction(
        fun,        //model function: returns either value y(x) or point [x,y(x)]
        magnitude,  //scales graph [x,f(x)]
    ) {
        magnitude = magnitude || 1;
        return function (x) {
            const point = fun(x);
            const [xx, yy] = typeof point === 'object' ? point : [x, point];
            const res = ssF.modelToMedia([xx*magnitude, yy*magnitude]);
            return res;
        }
    }
})();
