(function () {
    var {
        $$, nsmethods, eachprop, nssvg,
    } = window.b$l.nstree();
    nsmethods.drawGraphLegend = drawGraphLegend;
    return;


    ///==========================================
    /// API engine
    ///==========================================
    function drawGraphLegend({
        graphFM_self,
        axisXLegend,
        axisYLegend,
        dimX_withMarg,
        marginX,
        dimY_withMarg,
        marginY,
    }) {
        //======================================================
        // //\\ draws legend
        //======================================================
        drawsLegendl({ legend: axisYLegend });
        //the x legend's positions are from the plot's bottom right corner
        drawsLegendl({ legend: axisXLegend,
            offset: {
                x: dimX_withMarg + marginX,
                y: dimY_withMarg + marginY,
        } });
        //======================================================
        // \\// draws legend
        //======================================================
        return;


        //==================================================
        // //\\ draws x and y axes legends
        //==================================================
        function drawsLegendl({ legend, offset }) {
            offset = offset || { x: 0, y: 0 };
            let med = graphFM_self.gmedia$();
            legend.forEach(subLeg => {
                var sstyle = subLeg.style;
                if (subLeg.text.match(/^\s*<text>/)) {
                        let html = subLeg.text.replace(/<text>/, '').replace(/<\/text>/, '');
                        const x = offset.x + subLeg.x;
                        const y = offset.y + subLeg.y;
                        var t = $$.cNS('text')
                            .to(med)
                            .aNS('x', x)
                            .aNS('y', y)
                            ();
                        //optional: degrees to turn the text about its x, y;
                        //-90 runs it upward
                        if (subLeg.rotate) {
                            t.setAttribute('transform',
                                `rotate(${subLeg.rotate} ${x} ${y})`);
                        }
                        t.innerHTML = html;
                        eachprop(sstyle, (prop, pname) => {
                           t.style[pname] = prop;
                        });
                } else {
                    nssvg.printText({
                        text: subLeg.text,
                        x: offset.x + subLeg.x,
                        y: offset.y + subLeg.y,
                        parent: med,
                        style: sstyle,
                    });
                }
            });
        }
        //==================================================
        // \\// draws x and y axes legends
        //==================================================
    }
})();
