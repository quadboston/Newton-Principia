# DATA TABLE FRAMEWORK AND STYLES

A page's data tables are usually defined in its file js/main-legend.js.

They are created and updated by src/base/lemma/media-model/legend-tables.js

* Note: this does not apply to the tables in the following pages,
* which have their own unique table constructors:
* L2, L3, L9, L10, P1, P2, L20, L21

Table styles are defined in src/base/css/subroots.css with the .main-legend classname.
* Note these styles apply to all tables except L2 and L3
- Use .tp-spacer to add a double line between rows (see L7 for example)
- Use .merge-cells to merge two cells in a row into one (see P17 for example)

The colours of the data itself is defined in each page's sconf.js file as they are used
to link text, model elements, and the data. 
*Use global colours as defined in contents/conf/lemma.conf.js rather than specifying page-only colours.


# DEFINING TABLE DATA

The page's stdMod.createsLegend runs once, when the page loads. It calls
ssF.createsLegendTable for each logic phase ("claim", "proof", ...) that has a table.

Example (Lemma 6):

    function createsLegend() {
        const angleBAD = [
            'angleBAD',
            'angle BAD',
            () => -rg.AB.angleGrad.toFixed() + 'ᵒ',
        ];
        const rectilinearAngle = [
            'L',
            'rectilinear angle',
            () => {
                const radians = -(rg.curveRotationAngle.angle + rg.originalGapTangent.angle);
                return (radians * 180 / Math.PI).toFixed() + 'ᵒ';
            },
        ];
        ssF.createsLegendTable({
            logic_phase: 'claim',
            rows: [[angleBAD]],
        });
        ssF.createsLegendTable({
            logic_phase: 'proof',
            rows: [[angleBAD], [rectilinearAngle]],
        });
    }

"rows" is a list of rows, and each row is a list of cells. All rows of a table should have
the same number of cells. Each cell has up to three elements, [topic, caption, value]:

1. topic
   Gives the cell its color, and highlights it along with the text links and the shapes of
   the same topic. 'angleBAD' becomes the css class tp-angle_b_a_d: capital letters turn into
   lowercase letters with an underscore prefix.
   Other css classes may follow after a space: 'ab fancy' adds the classes tp-ab and fancy.

2. caption
   Html, so special styling can be added with markup such as
   "Data is <span style='color:red'>special</span>"

3. value
   A function which returns the current value, as html or as a number. Numbers are shown
   with three decimals. Leave it out in cells without a value, such as ['spacer', ''].

Options of ssF.createsLegendTable:
- isVisible: a function; the table hides while it returns false (see the glossary's parabola)
- isRowVisible: a function of the row's index, which starts at 0; the row hides while it
  returns false (see the corollaries of L7)
- isMonospace: true shows the values in a monospace font


