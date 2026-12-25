// Legend tables: tables of values beside the diagram, one per logic phase.
//
// A page creates them on load, with ssF.createsLegendTable. An example:
//
//     ssF.createsLegendTable({
//         logic_phase: 'claim',
//         rows: [
//             [['AB', 'AB', () => rg.AB.abs], ['AD', 'AD', () => rg.AD.abs]],
//             [['ratio', 'AD : AB', () => rg.AD.abs / rg.AB.abs]],
//         ],
//     });
//
// Each row is a list of cells, [topic, caption, value]:
//   topic    the topic which colors and highlights the cell
//   caption  html
//   value    function which returns the current value, as html or as a number,
//            which is shown with three decimals; without it, the value is empty
(function () {
    const {
        $$, haz, sDomF, stdMod, toreg, rg,
    } = window.b$l.apptree({
        ssFExportList: {
            createsLegendTable,
            updatesLegendTablesDisplay,
        },
    });
    return;


    // shows or hides each legend table by its isVisible, and the table's rows
    // by isRowVisible;
    // the resize pass calls this before it measures the legend, so a
    // hidden table or row takes no space
    function updatesLegendTablesDisplay() {
        Object.values(haz(rg, 'main-legend') || {}).forEach(table => {
            table?.updatesTableDisplay?.();
        });
    }


    // Creates the table shown in the given logic phase.
    //   isVisible     function; by default, the table always shows in its phase
    //   isRowVisible  function of the row's index; by default, all rows show
    //   isMonospace   shows the values in a monospace font
    // Records it in rg['main-legend'][logic_phase].
    function createsLegendTable({
        logic_phase, rows, isVisible, isRowVisible, isMonospace,
    }) {
        const tableDom = $$.create('table')
            .to(stdMod.legendRoot$)
            .addClass('main-legend ' + logic_phase)
            .css('border-collapse', 'collapse')
            ();
        const valueCells = [];
        rows.forEach(cells => {
            const rowDom = $$.create('tr').to(tableDom)();
            cells.forEach(([topic, caption, value]) => {
                const valueCell$ = createsCell({ rowDom, topic, caption, isMonospace });
                if (value) {
                    valueCells.push({ valueCell$, value });
                }
            });
        });
        toreg('main-legend')(logic_phase, {
            tableDom,
            updatesLegend,
            updatesTableDisplay,
        });
        updatesTableDisplay();
        return;


        function updatesLegend() {
            valueCells.forEach(({ valueCell$, value }) => {
                valueCell$.html(formatsValue(value()));
            });
            updatesTableDisplay();
        }

        function updatesTableDisplay() {
            if (isVisible) {
                // '' leaves display to CSS, which hides tables
                // of other logic phases
                tableDom.style.display = isVisible() ? '' : 'none';
            }
            if (isRowVisible) {
                [...tableDom.rows].forEach((row, rowIx) => {
                    row.style.display = isRowVisible(rowIx) ? '' : 'none';
                });
            }
        }
    }

    // creates two table cells, for the caption and for the value;
    // returns the value's
    function createsCell({ rowDom, topic, caption, isMonospace }) {
        const cssClass = 'tostroke tocolor tobold tp-' + sDomF.toCssIdentifier(topic);
        $$.create('td')
            .html(caption)
            .addClass(cssClass)
            .to(rowDom);
        return $$.create('td')
            .addClass('value ' + cssClass + (isMonospace ? ' monospace' : ''))
            .css('padding-right', '4px')
            .css('padding-left', '0px')
            .to(rowDom);
    }

    function formatsValue(value) {
        return typeof value === 'number' ? value.toFixed(3) : value || '';
    }
})();
