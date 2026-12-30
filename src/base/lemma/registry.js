// The registry, rg, keeps the points, lines and other objects of the diagram
// by name: rg.A is the point A, and rg.A.rgId is its name, 'A'.
(function () {
    const { sn } = window.b$l.nstree();
    const sapp = sn('sapp');
    const rg = sn('rg', sapp);
    sapp.toreg = toreg;
    sapp.topos = topos;
    return;


    // Registers the object rg[id], unless it is registered already, and
    // returns a function which sets its properties. Calls can be chained:
    //      toreg('A')
    //          ('caption', 'A′')
    //          ({ undisplay: true, pos: [1, 2] })
    // toreg('A')() returns the object, and toreg('A')('pos') the property.
    function toreg(id) {
        register(id);
        return update;

        function update(key, value) {
            if (arguments.length === 0) return rg[id];
            if (arguments.length === 2) {
                rg[id][key] = value;
            } else if (typeof key === 'string') {
                return rg[id][key];
            } else {
                Object.assign(rg[id], key);
            }
            return update;
        }
    }

    // Sets the position of rg[id], and returns the position.
    function topos(id, pos) {
        register(id).pos = pos;
        return pos;
    }

    function register(id) {
        return sn(id, rg, { rgId: id });
    }
})();
