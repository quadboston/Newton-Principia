//A body moves on a conic under a force Kepler_g / r² toward the focus S.
//Notation for the body at point P:
//  r         distance SP
//  fi        angle from the conic's axis to SP; r = lat / (1 - e*cos(fi))
//  e         eccentricity
//  lat       half of the latus rectum
//  omega     angle from the direction SP to the direction of motion
//  om        sin(omega)
//  Kepler_v  speed of the body
(function () {
    const sn = window.b$l.sn;
    const mat = sn('mat');
    const conics = sn('conics', mat);
    conics.velocityOnConic = velocityOnConic;
    conics.conicFromVelocity = conicFromVelocity;
    return;


    //finds the speed, and the sine and cosine of omega, where omega is
    //between 90° and 180°, from the conic and the place on it
    function velocityOnConic({ lat, fi, e, Kepler_g }) {
        const eta = 1 - e*Math.cos(fi);
        const r = lat / eta;
        const om = eta / Math.sqrt(e*e - 1 + 2*eta);
        const cosOmega = -Math.sqrt(Math.max(0, 1 - om*om));
        const Kepler_v = Math.sqrt(Kepler_g*lat) / (Math.abs(om) * Math.abs(r));
        return { om, cosOmega, Kepler_v };
    }


    //finds the conic, and the place on it, from the distance and direction
    //of motion
    function conicFromVelocity({
        r,
        lat,
        om,
        signCosOmega = -1, //only the sign is used
    }) {
        if (Math.abs(om) > 0.9999999) {
            //keeps the motion slightly off the perpendicular to SP, where the
            //conic can be a circle, on which fi is undefined
            om = Math.sign(om) * 0.999999;
            if (signCosOmega === 0) {
                signCosOmega = 1;
            }
        }
        const eta = lat / r;
        const eta_om = eta/om;
        const e = Math.sqrt(eta_om*eta_om - 2*eta + 1);

        //rounding can take the cosine slightly out of its range
        const cosFi = Math.max(-1, Math.min(1, (1 - eta)/e));
        const fiAbs = Math.acos(cosFi);

        //the two branches of a hyperbola are on opposite sides of the
        //asymptote's angle
        const asymptoteFi = e <= 1 ? 0 : Math.acos(1/e);
        const branch = fiAbs < asymptoteFi ? -1 : 1;
        const fi = fiAbs * branch * -Math.sign(om * signCosOmega);
        return { e, fi };
    }
})();
