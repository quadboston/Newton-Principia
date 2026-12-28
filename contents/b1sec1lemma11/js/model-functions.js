(function () {
    var {
        mat,
        ssD,
    } = window.b$l.apptree({
        setModule,
    });
    return;


    function setModule() {
        createsModelFunctions();
    }


    //=================================================
    // //\\ configures repo of "experimental" functions
    //=================================================
    function createsModelFunctions() {
        var scale = 1; //typical lengh for geometrical model
        ssD.repoConf = [
            {
                fname: "Original function: y = ax^2+bx^3 ... ",
                fun: x => {
                    return [x, mat.polynomialAt(x*scale, [
                        0,
                        0,
                        -0.81,  //2
                        +0.88, //3
                        -0.5,
                        -0,    //x^5
                        -0.08, //x^6
                        0,
                        0,
                        0,
                        0,
                        0,
                        0.023, //x^12
                        0,
                        0,
                        0,
                        -0.018, //x^16
                    ])];
                }
            },
        ];
    }
    //=================================================
    // \\// configures repo of "experimental" functions
    //=================================================
})();
