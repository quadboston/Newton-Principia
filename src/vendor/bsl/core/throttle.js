// //\\//   attaches library function to b$l
(function () {
    const ns	= window.b$l;
    ns.throttle = throttle;
    return;


    ///This is a throttler not bouncer.
    ///
    ///Useful for resize event
    ///Input:    wait       - how much to wait till call,
    ///                       Fires if called at elapsed > wait.
    ///                       If not called this way, then
    ///                       times out to wait, since last call.
    ///          fun        - throttlee,
    function throttle(fun, wait) {
        let timeout = null;
        let timeStart = null;
        return function () {
            const time    = Date.now();
            timeStart   = timeStart === null ? time : timeStart;
            const elapsed = time - timeStart;

            if (elapsed > wait) {
                fun();

                if (timeout !== null) clearTimeout(timeout);

                timeout = null;
                timeStart = null;
                return;
            }
            //.this statement prevents program from extension of the term
            //.in contrary to bouncer which extends the term
            if (timeout !== null) {
                return;
            }

            timeout = setTimeout(
                function () {
                    fun();
                    timeout = null;
                    timeStart = null;
                },
                wait
            );
            timeStart = time;
        };
    };
})();
