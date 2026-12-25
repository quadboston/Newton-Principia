// Limits how often a function runs.
(function () {
    window.b$l.throttle = throttle;
    return;


    //Returns a function that runs fun after wait milliseconds. Calls made during
    //the wait are covered by that run. If the browser is too busy to run fun in
    //time, the next call runs it.
    function throttle(fun, wait) {
        let timer = null;
        let startTime;
        return () => {
            if (timer === null) {
                startTime = Date.now();
                timer = setTimeout(runs, wait);
            } else if (Date.now() - startTime > wait) {
                clearTimeout(timer);
                runs();
            }
        };

        function runs() {
            timer = null;
            fun();
        }
    }
})();
