/*  ********************************************************************
 *  Calculates a set of points along a conic based on the
 *  given orbit parameters and adds them as svgs paths in the model.
 *
 *  NOTE: This module is used for Propositions 12-17. There are
 *  others currently used for P6-11, L20-21, and P41. Though this
 *  one can be used to draw any conic (ellipse, parabola,
 *  hyperbola w/out asymptotes) as needed.
 *
 * ************************************************************************/
(function(){
const {     sn, $$, nssvg, has, haz, mat, mcurve, stripp, apush,
            tpelect, CONST,
            nsmethods, fconf, ssF, stdMod, sconf, rg,  gshapes,
      } = window.b$l.atree({ stdModList: {
            init__borbitTripleShapes,
            establishesEccentricity,
        },
      });
const { POINT, CURVE } = CONST;
return;


//todom merge with function init__orbit8graph
///creates
///         bodyq2pos,
///         gshape2svg,
///as properties of rg[ dqName ] and rg[ rgn ]
function init__borbitTripleShapes( orbPars ){
    //camel to snake
    const c2s = nsmethods.rgn2snake;
    //------------------------------------------
    // //\\ defaults
    //------------------------------------------
    //options are provided from orbPars for sample or
    //from sconf.orbitParameters for orbit,
    var orp = orbPars;
    var rgn = orp.rgn;
    var dqName = orp.dqName;
    var areaName = orp.areaName;
    var tpname  = c2s('tp-' + rgn);
    var tpname_dq  = dqName ? c2s('tp-' + dqName) : null;
    var tpname_area = areaName ? c2s('tp-' + areaName): null;
    //------------------------------------------
    // \\// defaults
    //------------------------------------------
    orp.bodyName = orp.bodyName || 'P';
    var rgBody = rg[ orp.bodyName ];
    orp.protectedQ = protectedQ;
    // specify these in orbPars to draw segment, otherwise
    // full ellpse will be drawn
    // these vals are used here & graph-array
    orp.qSTART = orp.qSTART ? orp.qSTART: -Math.PI;
    orp.qEND = orp.qEND ? orp.End: Math.PI;
    //must already exist:
    var rgX = rg[ rgn ];
    var rgDq = dqName ? rg[ dqName ] : null; //"twin-object" for rgX
    const result = {
        bodyq2pos, // f : q |-> rr, rr is in |R^2
        gshape2svg,
    };
    Object.assign( rgX, result );
    //todom this does not create gshape for rgDq and
    //gshape2svg is not autocalled in upcreate_media
    rgDq && Object.assign( rgDq, result );
    gshape2svg();
    return;

    // algorithm: q -> conic in polar coordinates -> cartesian [x,y]
    // also called from other modules to determine position
    // of specified points,
    function bodyq2pos(
        //inner parameter for conics, usually angle,
        //aka below poz.x =
        //  signedRo * Math.cos( q + orp.mainAxisAngle );
        q
    ){
        var den = 1 - orp.eccentricity * Math.cos(q);
        if( den === 0 ) {
            ////floating point error protection:
            ////protection for cos does not work well when cos = 1-x^2/2,
            ////this is why we do this validator here,
            ////for parabala it cannot be < 0 and for hyperbola,
            ////both > 0 and < 0 can happen, so make (todm) it positive:
            den = 1e-20;
        }
        var signedRo = orp.latus / den;
        /*
        //covered below? do remove?
        if( fconf.effId === "prop_from_14_to_17" ) {
            if( orp.conicSignum === -1 && Math.abs( rgBody.q ) <
                orp.SINGULARITY_ANGLE ) {
                ////in this proposition, we keep position P = constant, so
                ////do invert signedRo for opposite branch of hyperbola,
                ////alternatively: signedRo = Math.abs( signedRo );
                signedRo = -signedRo;
            }
        }
        */
        if( orp.conicSignum === -1 && Math.abs( rgBody.q ) < orp.SINGULARITY_ANGLE ) {
            ////this probably covers proposition 14,

            ////in this proposition, we keep position P = constant, so
            ////do invert signedRo for opposite branch of hyperbola,
            ////alternatively: signedRo = Math.abs( signedRo );
            signedRo = -signedRo;
        }

        var x = signedRo * Math.cos( q + orp.mainAxisAngle );
        var y = signedRo * Math.sin( q + orp.mainAxisAngle );
        return [ x, y ];
    }

    ///prepares array of model points in range qSTART, qEND
    function trange2points({ qSTART, qEND, stepsCount, }){
        var newpoints = [];
        var qStep = ( qEND - qSTART ) / stepsCount;
        for( var qix = 0; qix<=stepsCount; qix++ ) {
            var q = qSTART + qStep * qix;
            if( 1 !== orp.conicSignum ) {
                ////hyperbola or parabola
                q = protectedQ( q );
            }
            newpoints.push( bodyq2pos( q ) );
        }
        return newpoints;
    }

    ///prepares array of model points from rgBody or
    ///from orp.qSTART
    //returns unclosed curve with end point =/= first point exactly
    function ownrange2points({ stepsCount, doDeltaArc })
    {
        if( doDeltaArc ) {
            var qSTART = rgBody.q;
            var qEND = rgBody.q + orp.sagittaDelta_q;
        } else {
            var qSTART = orp.qSTART;
            var qEND = orp.qEND;
        }
        var points = trange2points({ qSTART, qEND, stepsCount });
        //does close the poly:
        //points[ points.length - 1 ] = points[ 0 ];

        return points;
    }
    ///function for code migration, no protection,
    ///twin of trange2points
    function ownrange2points_byStartEnd({ stepsCount, start, end }){
        var points = [];
        var qStep = ( end - start ) / stepsCount;
        for( var qix = 0; qix <= stepsCount; qix++ ) {
            var q = start + qStep * qix;
            points.push( bodyq2pos( q ) );
        }
        return points;
    }

    // split hyperbola into two arrays
    function splitAtAsymptotes(points) {
        const n = points.length;
        // Find distances between consecutive points (looping around)
        const distances = points.map((p, i) => {
            const next = points[(i + 1) % n];
            const dx = next[0] - p[0];
            const dy = next[1] - p[1];
            return Math.hypot(dx, dy);
        });

        // Find two largest jumps
        const jumpIndices = distances
            .map((d, i) => ({ dist: d, index: i }))
            .sort((a, b) => b.dist - a.dist)
            .slice(0, 2)
            .map(o => o.index)
            .sort((a, b) => a - b);

        const [cut1, cut2] = jumpIndices;

        // Slice into two arrays
        const branch1 = points.slice(cut1 + 1, cut2 + 1);
        const branch2 = points.slice(cut2 + 1).concat(points.slice(0, cut1 + 1));

        return [branch1, branch2];
    }

    function gshape2svg(arg){const {
        doDeltaArc //do delta arc only, do not try area,
    }=stripp(arg)
        const rgXX = doDeltaArc ? rgDq : rgX;
        var curvePoints = ownrange2points({
            stepsCount:800,
            doDeltaArc
        });
        // scales up conic
        var medpoints = curvePoints.map( cp =>
            ssF.modpos2medpos( cp, stdMod ) );
        // defines segment of conic
        if(orp.highlightSeg) {
            var segPoints = ownrange2points_byStartEnd({
                stepsCount:800,
                start: orp.segStart,
                end: orp.segEnd
            });
            segPoints = segPoints.map( sp => ssF.modpos2medpos( sp, stdMod ) );
        }
        if( -1 === orp.conicSignum ) {
            // draw hyperbola as two svg curves so asymptotes don't show
            const [branchA, branchB] = splitAtAsymptotes(medpoints);

            var polylineSvgA = rgXX.polylineSvgA = nssvg.polyline({
                pivots  : branchA,
                svgel   : rgXX.polylineSvgA,
                parent  : stdMod.medScene,
            });
            if( !has( rgXX, 'polylineSvgA$' ) ) {
                rgXX.polylineSvgA$ = $$.$( polylineSvgA );
            }
            rgXX.polylineSvgA$.removeClass( 'hidden' );
            rgXX.polylineSvgA$.addClass( 'tostroke thickable ' + tpname );

            nssvg.polyline({
                rgX: rgXX,
                pivots  : branchB,
                svgel   : rgXX.svgel,
                parent  : stdMod.medScene,
            });
            var tpnameFinal = doDeltaArc ? tpname_dq : tpname;
            rgXX.svgel$.addClass( 'tostroke thickable ' +
                        tpnameFinal );
        } else {
            // draw ellipse/parabola in svg
            nssvg.polyline({
                rgX: rgXX,
                pivots  : medpoints,
                svgel   : rgXX.svgel,
                parent  : stdMod.medScene,
            });
            var tpnameFinal = doDeltaArc ? tpname_dq : tpname;

            let cls = nsmethods.stripsExtraSpace( tpnameFinal +
                (rgXX.cssClass? ' '+rgXX.cssClass:'') );
            rgXX.svgel$.cls( cls );
            if( rgXX.polylineSvgA$ ) {
                rgXX.polylineSvgA$.addClass( 'hidden' );
            }
        }

        //arc does not have area
        //"no more dq below" ...
        if( doDeltaArc ) return;

        //------------------------------------------------------
        // //\\ adds area to orbit or orbit-sample
        //------------------------------------------------------
        if( areaName ) {
            let rgA = rg[ areaName ];
            nssvg.polyline({
                rgX: rgA,
                pivots: medpoints,
                svgel: rgA.svgel,
                parent: stdMod.medScene,
            });
            rgA.svgel$.addClass('tofill ' + tpname_area +
                (rgA.cssClass ? ' '+rgA.cssClass : ''));
            if( has( rgA.undisplay )){
                rgA.svgel$.tgcls( 'undisplay', rgA.undisplay );
            }
        }
        //------------------------------------------------------
        // \\// adds area to orbit or orbit-sample
        //------------------------------------------------------
    }

    function protectedQ( q ) {
        if( Math.abs( q - orp.SINGULARITY_ANGLE ) < orp.ANGLE_BOUNDARY ) {
            ////avoids singularity
            q = q < 0 ? -orp.UPPER_BOUNDARY : orp.UPPER_BOUNDARY;
        }
        return q;
    }
}

///sets a,b,c,lambda, excentricity for orp from
///excentricity and orp.latus
function establishesEccentricity(
    //latus is used from orp.latus and
    //only to set orp.B, orp.A, orp.C

    eccentricity,

    //optional, changes the latus, must be
    //"falsy" if orbPars is present
    doAdjustLatus,

    //variable orp,
    //for case additional orbit is drawn
    orbPars
){
    //possibly called 6x on page load (3x per conic)
    //and any time Pv/pv are dragged (only for appropriate conic)
    //and once more per conic when switching tabs
    //console.log('e: ' + eccentricity);

    var orp = orbPars || sconf.orbitParameters;
    var rgBody = rg[ orp.bodyName ];
    var SAFE_VALUE = 1e-8;
    orp.ANGLE_BOUNDARY = SAFE_VALUE;

    //protects against parabola case by making conic ellipse
    if( ( eccentricity === 1 || eccentricity < 1 ) && eccentricity > 1-SAFE_VALUE ) {
        eccentricity = 1-1.2*SAFE_VALUE;
    }
    orp.conicSignum = eccentricity >= 1 ? -1 : 1;

    if( doAdjustLatus ) {
        orp.latus = Math.abs( rgBody.abs *
            ( 1 - eccentricity * Math.cos( rgBody.q ) ) );
    }
    orp.eccentricity = eccentricity;

    //// orbit parameters,
    //// derived from eccentricity and latus
    orp.lambda2      = Math.abs( 1 - orp.eccentricity*orp.eccentricity );
    orp.lambda       = Math.sqrt( orp.lambda2 );
    //if( orp.conicSignum === 0 || orp.conicSignum === -1 ) {
    if( orp.conicSignum === -1 ) {
        ////hyperbola
        orp.SINGULARITY_ANGLE    = Math.acos(1/orp.eccentricity);
        orp.LOW_BOUNDARY         = orp.SINGULARITY_ANGLE - orp.ANGLE_BOUNDARY;
        orp.UPPER_BOUNDARY       = orp.SINGULARITY_ANGLE + orp.ANGLE_BOUNDARY;
    }
    //for backward compatibility:
    //var ellipseType  = Math.sign( 1 - orp.eccentricity );
    orp.B = orp.latus / orp.lambda;
    orp.A = orp.B / orp.lambda;
    orp.C = orp.A * orp.eccentricity;
    !orbPars && eccentricity2sliderPos();
}

///decorates media,
///only for default sconf.orbitParameters
function eccentricity2sliderPos (){
    if( !has( rg, 'ZetaEnd' ) ) return;
    var orp = sconf.orbitParameters;
    var scale = rg.ZetaEnd.pos[0] - rg.ZetaStart.pos[0];
    var zeta = Math.atan( orp.eccentricity );
    rg.Zeta.pos[0] = zeta / (Math.PI / 2) * scale + rg.ZetaStart.pos[0];
    rg.ZetaCaption.pos[0] = rg.Zeta.pos[0];
    rg.ZetaCaption.caption = orp.eccentricity.toFixed(3);
}

//what this comment is about?
//this function does not change eccentricity (except SAFE_VALUE case),
//mostly just flips model from ellipse to hyperbola based on e
//console.log('newEccentricity: ' + eccentricity.toFixed(3));
})();
