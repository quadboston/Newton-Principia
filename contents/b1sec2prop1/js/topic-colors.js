// The colors of the topics. A topic is a shape, or a group of shapes, which
// the text can highlight: ¦Bc¦line Bc¦¦ highlights the shapes of topic "Bc".
(function () {
    const {
        ssD, topicColors_repo,
    } = window.b$l.apptree({ stdModExportList: { choosesTopicColors } });
    return;


    // gives { topicId: [red, green, blue, opacity, highlighted opacity], ... };
    // without the opacities, a topic is translucent until it's highlighted,
    // which is good for areas, but not for lines
    function choosesTopicColors() {
        const {
            givenColor, corollaryColor, proofArea, deviationAreaColor,
        } = topicColors_repo;
        const bodyColor = solid(topicColors_repo.bodyColor);
        const forceColor = solid(topicColors_repo.forceColor);
        const infoColor = solid(topicColors_repo.infoColor);
        const proofColor = solid(topicColors_repo.proofColor);
        const sunColor = solid(topicColors_repo.sunColor);
        const supplementColor = solid(topicColors_repo.supplementColor);
        const deviationColor = solid(deviationAreaColor);

        const topicColors = {
            bodyColor, forceColor, proofColor, deviationColor, deviationAreaColor,
            force: forceColor,
            time: infoColor,
            dt: infoColor,
            S: sunColor,

            // The body's path, and the triangles between it and S.
            // A triangle has two topics, "SAB" and one of the last two here;
            // as these come later, they give the triangle its color.
            ...withColor(bodyColor, 'A B C D E F AB BC CD DE EF'),
            ...withColor(givenColor, 'SA SB SC SD SE SF BS SAB SBC SCD SDE SEF'),
            'kepler-triangle-odd': topicColors_repo['kepler-triangle-odd'],
            'kepler-triangle-even': topicColors_repo['kepler-triangle-even'],

            // the body's way without the force
            ...withColor(proofColor, 'c d e f Bc Cd De Ef Cc Dd Ee Ff Sc Sd Se Sf'),
            ...withColor(proofArea, 'SBc SCd SDe SEf'),

            // forces, their parallelograms and sagittas
            ...withColor(forceColor, 'force-0-applied force-1-applied ' +
                'force-2-applied force-3-applied force-4-applied ' +
                'V Z BV BU EW ABCV DEFZ'),
            ...withColor(corollaryColor, 'AC DF'),

            // the velocity at A, and the perpendicular to the tangent
            ...withColor(supplementColor, 'v Av P T SP TP'),
        };
        return { ...topicColors, ...ssD.prop2TopicColors?.(topicColors) };
    }

    function solid([red, green, blue]) {
        return [red, green, blue, 1, 1];
    }

    function withColor(color, topicIds) {
        return Object.fromEntries(topicIds.split(' ').map(id => [id, color]));
    }
})();
