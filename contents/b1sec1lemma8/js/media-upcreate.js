(function () {
    var {
        $$, haz, ssF, stdMod, rg, toreg, nssvg
    } = window.b$l.apptree({
        stdModExportList: {
            media_upcreate___part_of_medupcr_basic,
        },
    });
    return;


    //=========================================================
    // //\\ lemma custom addons
    //      - called every time model changes
    //      - all it seems to do is paint the arcs
    //      - the rest is drawn in src\base\lemma\media-model\media-upcreate.js
    //=========================================================
    function media_upcreate___part_of_medupcr_basic() {
        //console.log('updating/creating arcs')
        ssF.drawCurveAndArc();
        ssF.drawMagnifiedArc(200);

        //==========================================
        // //\\ fill areas (loosely adapted from L9)
        //==========================================

        // draw proof triangles first so they're on the bottom
        calculateTriangleArea('area-rAd', rg.A.medpos, rg.d.medpos, rg.r.medpos);
        paintArea('area-rAd', null, 'area-r_ad');

        calculateTriangleArea('area-rAb', rg.A.medpos, rg.b.medpos, rg.r.medpos);
        paintArea('area-rAb', null, 'area-r_ab');

        calculateCurvedTriangleArea('area-rAcb', 'tp-arc-_ab', rg.A.medpos, rg.b.medpos, rg.r.medpos);
        paintArea('area-rAcb', null, 'area-r_acb');

        // draw claim triangles
        calculateTriangleArea('area-RAD', rg.A.medpos, rg.D.medpos, rg.R.medpos);
        paintArea('area-RAD', null, 'area-_r_a_d');

        calculateTriangleArea('area-RAB', rg.A.medpos, rg.B.medpos, rg.R.medpos);
        paintArea('area-RAB', null, 'area-_r_a_b');

        calculateCurvedTriangleArea('area-RACB', 'tp-arc-_a_b', rg.A.medpos, rg.B.medpos, rg.R.medpos);
        paintArea('area-RACB', null, 'area-_r_a_c_b');

        function calculateTriangleArea(rgId, Apos, Bpos, Rpos) {
            var area = toreg(rgId)();
            area.startPoint = Apos;
            area.endPoint = Bpos;
            area.Rpos = Rpos;

            area.dd = `M${area.startPoint[0]} ${area.startPoint[1]} 
            L${area.endPoint[0]} ${area.endPoint[1]} 
            L${area.Rpos[0]} ${area.Rpos[1]} 
            Z`;
        }

        function calculateCurvedTriangleArea(rgId, arc, Apos, Bpos, Rpos) {
            var area = toreg(rgId)();

            // Clone the arc
            const originalPolyline = document.getElementsByClassName(arc)[0];
            const pointsArray = originalPolyline.getAttribute("points").split(" ").map(point => point.split(","));

            // Construct the `d` value for the path
            let dValue = `M${pointsArray[0][0]} ${pointsArray[0][1]}`;
            for (let i = 1; i < pointsArray.length; i++) {
                dValue += ` L${pointsArray[i][0]} ${pointsArray[i][1]}`;
            }
            dValue += ` L${Rpos[0]} ${Rpos[1]}`;
            dValue += " Z"; // Close the path

            area.dd = dValue;
        }

        // todo: removing unused fullMode param turns triangles black - why??
        function paintArea(areaId, fullMode, topicGroup_decapitalized) {
            var area = rg[areaId];

            area.mediael = nssvg.createsOrUpdates({
                svgel: area.mediael,
                type: 'path',
                d: area.dd,
                parent: stdMod.svgScene
            });

            $$.wrap(area.mediael)
                .addClass(`tp-${topicGroup_decapitalized} tofill`)
                .toggleClass('undisplay', haz(area, 'undisplay'));
        }

        //==========================================
        // \\// fill areas
        //==========================================
    }
    //=========================================================
    // \\// lemma custom addons
    //=========================================================
})();
