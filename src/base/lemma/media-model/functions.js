(function () {
    var {
        ssF,
    } = window.b$l.apptree({
        ssFExportList: {
            modFun2innFun,
        },
    });
    return;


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
