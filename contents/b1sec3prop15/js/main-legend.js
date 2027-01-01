// The table beside the diagram, with a column for each of the two orbits.
// In the proof, the last three rows are equal: they are the rectangle contained
// by the axes, and the two products of the text which are proportional to it.
(function () {
    const {
        $$, ssF, sDomF, rg, toreg, stdMod,
    } = window.b$l.apptree({ stdModExportList: { createsLegend } });
    const ROOT_OF_L = '√<span class="under-root">L</span>';
    return;


    // called by the shared code when the page loads
    function createsLegend() {
        const twoEllipses = [
            { orbit: 'outer', caption: 'outer orbit', topicId: 'outerOrbit' },
            { orbit: 'inner', caption: 'inner orbit', topicId: 'innerOrbit' },
        ];
        createTable({
            logic_phase: 'claim',
            columns: twoEllipses,
            rows: [
                { caption: 'major axis A', part: 'Axis', value: axis },
                { caption: 'period T', part: 'Period', value: period },
                { caption: 'T² : A³', part: 'Orbit', value: squareToCube },
                { caption: 'turns made', part: 'Body', value: turns },
            ],
        });
        createTable({
            logic_phase: 'proof',
            columns: twoEllipses,
            rows: [
                { caption: 'major axis A', part: 'Axis', value: axis },
                { caption: 'minor axis B', part: 'Minor', value: minorAxis },
                { caption: 'latus rectum L', part: 'Latus', value: latusRectum },
                { caption: 'period T', part: 'Period', value: period },
                { caption: 'rectangle A × B', part: 'Rectangle', value: rectangle },
                {
                    // the raised 3/2 doesn't make the row higher
                    caption: ROOT_OF_L + ' × A<sup style="line-height: 0">3/2</sup>',
                    part: 'FromAxis',
                    value: fromAxis,
                    hasRoot: true,
                },
                {
                    caption: ROOT_OF_L + ' × T',
                    part: 'FromPeriod',
                    value: fromPeriod,
                    hasRoot: true,
                },
            ],
        });
        createTable({
            logic_phase: 'corollary',
            columns: [
                { orbit: 'outer', caption: 'ellipse', topicId: 'outerOrbit' },
                { orbit: 'circle', caption: 'circle', topicId: 'circle' },
            ],
            rows: [
                { caption: 'major axis, diameter', part: 'Axis', value: axis },
                { caption: 'period', part: 'Period', value: period },
                { caption: 'turns made', part: 'Body', value: turns },
            ],
        });
    }


    //==============================================
    // //\\ values
    //==============================================
    function axis(orbit) {
        return rg.orbits[orbit].axis.toFixed(2);
    }

    function period(orbit) {
        return rg.periods[orbit].toFixed(2);
    }

    function minorAxis(orbit) {
        return ssF.minorAxisOf(rg.orbits[orbit]).toFixed(2);
    }

    function latusRectum(orbit) {
        return ssF.latusRectumOf(rg.orbits[orbit]).toFixed(2);
    }

    function rectangle(orbit) {
        return (rg.orbits[orbit].axis * ssF.minorAxisOf(rg.orbits[orbit])).toFixed(2);
    }

    function fromAxis(orbit) {
        const rootL = Math.sqrt(ssF.latusRectumOf(rg.orbits[orbit]));
        return (rootL * rg.orbits[orbit].axis ** 1.5).toFixed(2);
    }

    function fromPeriod(orbit) {
        const rootL = Math.sqrt(ssF.latusRectumOf(rg.orbits[orbit]));
        return (rootL * rg.periods[orbit]).toFixed(2);
    }

    function squareToCube(orbit) {
        const square = rg.periods[orbit] ** 2;
        const cube = rg.orbits[orbit].axis ** 3;
        return `${square.toFixed(1)} : ${cube.toFixed(1)}`;
    }

    function turns(orbit) {
        return (rg.timeSlider.value / rg.periods[orbit]).toFixed(2);
    }
    //==============================================
    // \\// values
    //==============================================


    // A cell is highlighted together with the shape that it is about: the
    // period of the outer orbit has the topic "outerPeriod", and so on.
    function createTable({ logic_phase, columns, rows }) {
        const table = $$.create('table')
            .addClass('main-legend ' + logic_phase)
            .to(stdMod.legendRoot$)();
        const heading = $$.create('tr').to(table)();
        $$.create('td').to(heading);
        columns.forEach(({ caption, topicId }) => {
            createCell(heading, topicId, caption).classList.add('column-heading');
        });

        const updates = [];
        rows.forEach(({ caption, part, value, hasRoot }) => {
            const row = $$.create('tr').to(table)();
            if (hasRoot) row.classList.add('row-with-root');
            $$.create('td').html(caption).to(row);
            columns.forEach(({ orbit }) => {
                const topicId = topicOf(orbit, part);
                const cell = createCell(row, topicId, '');
                cell.classList.add('value');
                updates.push(() => { cell.innerHTML = value(orbit); });
            });
        });
        toreg('main-legend')(logic_phase, {
            tableDom: table,
            updatesLegend: () => updates.forEach(update => update()),
        });
    }

    function topicOf(orbit, part) {
        if (orbit === 'circle' && part === 'Axis') return 'circleDiameter';
        return orbit + part;
    }

    function createCell(row, topicId, html) {
        return $$.create('td')
            .html(html)
            .addClass('tostroke tocolor tobold tp-' + sDomF.toCssIdentifier(topicId))
            .to(row)();
    }
})();
