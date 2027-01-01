(function () {
    var { fconf } = window.b$l.apptree({});
    // The pages of the site, in the order of the list of contents. "title" is
    // for the browser's tab and "description" for search engines, which show
    // both. A page added here also needs its address in /sitemap.xml.
    fconf.ix2lemmaDef = [
        {
            sappId: 'home-pane',
            book: '',
            caption: 'Principia models',
            title: 'Newton’s Principia: interactive models',
            description: 'Interactive models of lemmas and propositions from Newton’s Principia. Drag ' +
                'points, step through the proofs, and see the limits in his geometry at work.',
        },

        {   sappId: 'b1sec1lemma2',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 2',
            title: 'Lemma 2: Area under a curve from rectangles – Newton’s Principia',
            description: 'See how rectangles inscribed in and circumscribed about a curve approach the ' +
                'area under it as their number grows. An interactive model of Newton’s Lemma 2.',
        },

        {   sappId: 'b1sec1lemma3',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 3',
            title: 'Lemma 3: Rectangles of unequal widths – Newton’s Principia',
            description: 'Newton’s Lemma 3 extends Lemma 2: rectangles of unequal widths also approach ' +
                'the area under a curve as all their widths shrink. Try it interactively.',
        },

        {   sappId: 'b1sec1lemma4',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 4',
            title: 'Lemma 4: Comparing two areas – Newton’s Principia',
            description: 'If the rectangles in two figures ultimately have the same ratio, so do the ' +
                'figures’ areas. An interactive model of Lemma 4 of Newton’s Principia.',
        },

        {   sappId: 'b1sec1lemma6',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 6',
            title: 'Lemma 6: Angle between chord and tangent – Newton’s Principia',
            description: 'Move B toward A and watch the angle between the chord and the tangent vanish. ' +
                'An interactive model of Lemma 6 of Newton’s Principia, with its proof.',
        },

        {   sappId: 'b1sec1lemma7',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 7',
            title: 'Lemma 7: Arc, chord and tangent – Newton’s Principia',
            description: 'As B approaches A, the ratios of the arc, the chord and the tangent approach ' +
                'equality. An interactive model of Lemma 7 of Newton’s Principia.',
        },

        {   sappId: 'b1sec1lemma8',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 8',
            title: 'Lemma 8: Similar vanishing triangles – Newton’s Principia',
            description: 'Three triangles, formed with an arc, its chord and its tangent, become similar ' +
                'as they vanish. An interactive model of Lemma 8 of Newton’s Principia.',
        },

        {   sappId: 'b1sec1lemma9',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 9',
            title: 'Lemma 9: Areas as the squares of the sides – Newton’s Principia',
            description: 'Near the point where a line meets a curve, the areas of two triangles are ' +
                'ultimately as the squares of their sides. An interactive model of Newton’s Lemma 9.',
        },

        {   sappId: 'b1sec1lemma10',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 10',
            title: 'Lemma 10: Distance and time squared – Newton’s Principia',
            description: 'At the very beginning of motion under any finite force, distance is as the ' +
                'square of the time. An interactive model of Lemma 10 of Newton’s Principia.',
        },

        {   sappId: 'b1sec1lemma11',
            book: 'Book 1',
            caption: 'Sec. 1, Lemma 11',
            title: 'Lemma 11: Curvature and the vanishing arc – Newton’s Principia',
            description: 'Where a curve has finite curvature, its distance from the tangent is ultimately ' +
                'as the square of the chord. An interactive model of Newton’s Lemma 11.',
        },

        {   sappId: 'b1sec2prop1',
            book: 'Book 1',
            caption: 'Sec. 2, Proposition 1',
            title: 'Prop. 1: Equal areas in equal times – Newton’s Principia',
            description: 'Why a body drawn toward a fixed center sweeps out equal areas in equal times, ' +
                'as in Kepler’s area law: Newton’s proof, step by step in an interactive model.',
        },

        {   sappId: 'b1sec2prop2',
            book: 'Book 1',
            caption: 'Sec. 2, Proposition 2',
            title: 'Prop. 2: Equal areas imply a central force – Newton’s Principia',
            description: 'If a moving body sweeps out equal areas in equal times around a fixed point, ' +
                'the force on it is directed toward that point. An interactive model of the proof.',
        },

        {   sappId: 'b1sec2prop6',
            book: 'Book 1',
            caption: 'Sec. 2, Proposition 6',
            title: 'Prop. 6: Measuring centripetal force – Newton’s Principia',
            description: 'How Newton finds the centripetal force from the shape of an orbit and the time. ' +
                'Change the curve, move the body, and compare the estimated and actual force.',
        },

        {   sappId: 'b1sec2prop7',
            book: 'Book 1',
            caption: 'Sec. 2, Proposition 7',
            title: 'Prop. 7: Force in a circular orbit – Newton’s Principia',
            description: 'A body moves in a circle under a force directed toward any given point. See how ' +
                'that force varies in an interactive model of Newton’s Proposition 7.',
        },

        {   sappId: 'b1sec2prop9',
            book: 'Book 1',
            caption: 'Sec. 2, Proposition 9',
            title: 'Prop. 9: Spiral orbits, inverse-cube force – Newton’s Principia',
            description: 'A body in an equiangular spiral is drawn to the center by a force inversely as ' +
                'the cube of the distance. An interactive model of Newton’s Proposition 9.',
        },

        {   sappId: 'b1sec2prop10',
            book: 'Book 1',
            caption: 'Sec. 2, Proposition 10',
            title: 'Prop. 10: Ellipse, force toward the center – Newton’s Principia',
            description: 'When a body moves in an ellipse and the force is toward the center, the force ' +
                'is as the distance. An interactive model of Proposition 10 of the Principia.',
        },

        {   sappId: 'b1sec3prop11',
            book: 'Book 1',
            caption: 'Sec. 3, Proposition 11',
            title: 'Prop. 11: Elliptical orbits, inverse-square law – Newton’s Principia',
            description: 'A body moves in an ellipse with the force toward a focus. See Newton’s proof ' +
                'that the force is inversely as the square of the distance, in an interactive model.',
        },

        {   sappId: 'b1sec3prop12',
            book: 'Book 1',
            caption: 'Sec. 3, Proposition 12',
            title: 'Prop. 12: Hyperbolic orbits, inverse-square law – Newton’s Principia',
            description: 'A body moves in a hyperbola with the force toward a focus, and the force is ' +
                'inversely as the square of the distance. An interactive model of Newton’s proof.',
        },

        {   sappId: 'b1sec3prop13',
            book: 'Book 1',
            caption: 'Sec. 3, Proposition 13',
            title: 'Prop. 13: Parabolic orbits, inverse-square law – Newton’s Principia',
            description: 'A body moves in a parabola with the force toward its focus, and the force is ' +
                'inversely as the square of the distance. An interactive model of Newton’s proof.',
        },

        /* Removed until interaction is redone
        {   sappId : 'b1sec3prop14',
            book : 'Book 1',
            caption : 'Sec. 3, Proposition 14',
        },

        {   sappId : 'b1sec3prop16',
            book : 'Book 1',
            caption : 'Sec. 3, Proposition 16',
        },*/

        {   sappId: 'b1sec3prop15',
            book: 'Book 1',
            caption: 'Sec. 3, Proposition 15',
            title: 'Prop. 15: Periods and major axes of orbits – Newton’s Principia',
            description: 'The squares of the periodic times in ellipses are as the cubes of the major ' +
                'axes, as in Kepler’s third law. Race two bodies around the same center of force.',
        },

        {   sappId: 'b1sec3prop17',
            book: 'Book 1',
            caption: 'Sec. 3, Proposition 17',
            title: 'Prop. 17: Orbit from position and velocity – Newton’s Principia',
            description: 'Given an inverse-square force and a body’s position and velocity, find its ' +
                'orbit. Change them and see the orbit become an ellipse, parabola or hyperbola.',
        },

        {   sappId: 'b1sec5lemma20',
            book: 'Book 1',
            caption: 'Sec. 5, Lemma 20',
            title: 'Lemma 20: A parallelogram and a conic – Newton’s Principia',
            description: 'As a point moves along a conic, the two lengths it cuts off on the sides of a ' +
                'parallelogram keep the same ratio. An interactive model of Newton’s Lemma 20.',
        },

        {   sappId: 'b1sec5lemma21',
            book: 'Book 1',
            caption: 'Sec. 5, Lemma 21',
            title: 'Lemma 21: Drawing a conic with rotating angles – Newton’s Principia',
            description: 'Two angles turn about fixed points, and as one intersection moves along a ' +
                'straight line, the other traces a conic. An interactive model of Newton’s Lemma 21.',
        },

        {   sappId: 'b1sec8prop41',
            book: 'Book 1',
            caption: 'Sec. 8, Proposition 41',
            title: 'Prop. 41: Orbits under any centripetal force – Newton’s Principia',
            description: 'Newton’s general method for finding an orbit, and the times along it, for any ' +
                'centripetal force, using areas under curves. An interactive model of Proposition 41.',
        },

        {   sappId: 'conics',
            book: 'Appendix',
            caption: '<em>Conics</em> reference',
            title: 'Conics: results Newton uses in the Principia',
            description: 'Interactive models of results from Apollonius’s Conics that Newton relies on in ' +
                'the Principia: the squares of ordinates (I.21) and equal focal angles (III.48).',
        },

        {   sappId: 'glossary',
            book: 'Appendix',
            caption: 'Glossary',
            title: 'Glossary of conic sections – Newton’s Principia',
            description: 'Conjugate diameters, latus rectum, ordinate and other terms for conic sections ' +
                'used in Newton’s Principia, each explained with an interactive diagram.',
        },
    ];
})();
