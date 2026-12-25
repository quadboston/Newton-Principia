(function () {
    const {
        sconf, toreg, ssD, sDomF,
        topicColors_repo, topicColors_repo_camel2col,
    } = window.b$l.apptree({ stdModExportList: {
            choosesTopicColors,
            registersTopicColors,
        },
    });
    return;


    function choosesTopicColors() {
        let {
            givenColor,
            proofColor,
            bodyColor,
            forceColor,
            infoColor,
            corollaryColor,
            proofArea,
            supplementColor,
            sunColor,
            deviationAreaColor,
        } = topicColors_repo;
        let deviationColor;

        {   const harden = col => ([col[0], col[1], col[2], 1, 1]);
            //0.5 is good for areas, bad for lines,
            //so, lines shold have color pattern [x,x,x,1,1]
            forceColor = harden(forceColor);
            bodyColor = harden(bodyColor);
            proofColor = harden(proofColor);
            infoColor = harden(infoColor);
            forceColor = harden(forceColor);
            supplementColor = harden(supplementColor);
            sunColor = harden(sunColor);
            deviationColor = harden(deviationAreaColor);
        }

        ///topic names elected
        const topicColors = {
            proofColor,
            forceColor,
            time: infoColor,                       //Time slider
            dt: infoColor, //Delta time slider
            bodyColor,
            deviationColor,
            deviationAreaColor,

            //The following sets the color of the text in
            //the text area for these triangles.  If
            //these are placed after "kepler-triangle-odd" and
            //"kepler-triangle-even", they will
            //also set the triangle color in the model area.
            //If these are removed the triangles
            //default to red and green "zebra-colors"
            //(for more see "src/base/parser/topic-colors.js" section
            //"generates pseudo-random zebra colors" in function
            //setsTopicStyles).
            "SBC": givenColor,
            "SCD": givenColor,
            "SDE": givenColor,
            "SEF": givenColor,
            "SAB": givenColor,

            "kepler-triangle-odd": topicColors_repo["kepler-triangle-odd"],
            "kepler-triangle-even": topicColors_repo["kepler-triangle-even"],

            "SBc": proofArea,
            "SCd": proofArea,
            "SDe": proofArea,
            "SEf": proofArea,

            "A": bodyColor,
            "B": bodyColor,
            "C": bodyColor,
            "D": bodyColor,
            "E": bodyColor,
            "F": bodyColor,

            "AB": bodyColor,
            "BC": bodyColor,
            "CD": bodyColor,
            "DE": bodyColor,
            "EF": bodyColor,

            "ABCV": forceColor,
            "DEFZ": forceColor,

            "Sc": proofColor,
            "Sd": proofColor,
            "Se": proofColor,
            "Sf": proofColor,

            //NOTE:
            //  this goes to color of displacement which is parallel
            //  to force and sagitta,
            //  the pcolor which one can try to set on line segment Cc config
            //  may be overriden by elected topic color:
            "Cc": proofColor,

            "Dd": proofColor,
            "Ee": proofColor,
            "Ff": proofColor,
            "force-0-applied": forceColor,
            "force-1-applied": forceColor,
            "force-2-applied": forceColor,
            "force-3-applied": forceColor,
            "force-4-applied": forceColor,

            "S": sunColor,

            "SA": givenColor,
            "SB": givenColor,
            "SC": givenColor,
            "SD": givenColor,
            "SE": givenColor,
            "SF": givenColor,

            "BU": forceColor,
            "EW": forceColor,
            "AC": corollaryColor,
            "Av": supplementColor,
            "DF": corollaryColor,

            force: forceColor,
            "Z": forceColor,
            "V": forceColor,
            "BV": forceColor,

            //perpendicular
            "SP": supplementColor,
            "P": supplementColor,
            //tangent
            "T": supplementColor,
            "TP": supplementColor,

            "c": proofColor,
            "d": proofColor,
            "e": proofColor,
            "f": proofColor,

            "Bc": proofColor,
            "Cd": proofColor,
            "De": proofColor,
            "Ef": proofColor,

            "v": supplementColor,
        };
        const prop2Colors = ssD.prop2TopicColors?.(topicColors);
        if (prop2Colors) {
            Object.assign(topicColors, prop2Colors);
        }
        return topicColors;
    }

    function registersTopicColors(topicColors) {
        //==================================================
        // //\\ equalizes topicColors_elected, topicColors_repo, and
        // topicColors_repo_camel2col
        // which should be done in the core,
        //
        // this is abnormal, there must be two arrays:
        // topics_repo and topicColors
        //
        // expands predefinedTopic colors into rg,
        // todo rg.SCd will be crashed later without this
        // expansion, this scenario must have more steps
        //==================================================
        sconf.topicColors_elected = topicColors;
        ////array topicColors will be discraded upon leaving this function,
        Object.keys(topicColors).forEach(tpCamel => {
            //generates rg for all topics,
            //this code is a substitute of expand-config.js
            toreg(tpCamel)('pname', tpCamel);
            const tpLowKey = sDomF.toCssIdentifier(tpCamel);
            //compliments topicColors_repo from stuff created in this sconf,
            //topicColors_repo are based on non-Camel id,
            const fck = topicColors_repo[tpLowKey] = topicColors[tpCamel].concat();
            //compensates missing of "extend-confib" in engine core
            topicColors_repo_camel2col[tpCamel] = fck; //based on Camel Id
        });
        //==================================================
        // \\// equalizes topicColors_elected, topicColors_repo, and
        //==================================================
    }
})();
