(function(){
const {
    ssF,
} = window.b$l.atree({
    ssFList: {
        BodyMathJax_2_HTML,
    },
});
return;


function BodyMathJax_2_HTML(
    domEl, no_domEl_pretransformation, cbAfterMathJax
){
    {
        //skips text block without MathJax
        let iH = domEl.innerHTML;
        //todm a bit risky detection of MJ text
        if( iH.indexOf( '\\(' ) < 0 && iH.indexOf( '\\[' ) < 0 )
            return;
    }
    var count = 0;
    mathJax_2_HTML();
    return;

    ///===============================================
    /// waits for MathJax and fires it up over domEl
    ///===============================================
    function mathJax_2_HTML(){
        count++;
        if( count > 20 ) return;
        if( !window.MathJax_is_fully_loaded_flag ){
            console.log( 'Still waiting for MathJax. Timestamp=' +
                Date.now() );
            setTimeout( mathJax_2_HTML, 500 );
            return;
        }
        //todm possibly need own MJ promise?:
        //MathJax.startup.promise,
        //https://docs.mathjax.org/en/latest/web/
        //typeset.html#typeset-async
        let promise = Promise.resolve();
        function typeset(code) {
            promise = promise
                .then(() => MathJax.typesetPromise(code()))
                .catch((err) => console.log('Typeset failed: '
                    + err.message));
            return promise;
        }
        let ret = typeset(() => {
            //ccc( domEl.innerHTML );
            if( !no_domEl_pretransformation ) {
                ssF.finalizes_delayed_anchors(domEl);
            }
            return [domEl];
        })
        if( no_domEl_pretransformation && cbAfterMathJax ) {
            ret.then( cbAfterMathJax );
        }
    }
}
})();