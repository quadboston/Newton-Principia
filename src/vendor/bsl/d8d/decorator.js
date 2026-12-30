// creates html div overlay over draggable points for
// css animation of spinning arrows as defined in decorator.css.js
(function () {
    var { dpdec } = window.b$l.nstree();
    dpdec.adds_decorSpinner = adds_decorSpinner;
    return;


    ///creates spinner-decorator and
    ///attaches it to spinner_domParent
    function adds_decorSpinner({
        spinner_domParent, //usually dragSurface
        spinnerClsId,
        dragDecorColor, //individual_color for arrows
        parent_classes,
        orientation,
    }) {
        dpdec.createSliderArrowsCSS(); // default arrow styles
        //overrides color for specific points
        dpdec.creates_spinnerOwnCss(spinnerClsId, dragDecorColor, parent_classes);

        var decPoint = document.createElement('div');
        spinner_domParent.appendChild(decPoint);
        decPoint.setAttribute('class', 'brc-slider-draggee ' + spinnerClsId +
            (orientation ? ' ' + orientation : ''));
        decPoint.style.display = 'none';

        var left = document.createElement('div');
        left.setAttribute('class', 'brc-slider-draggee-left');
        decPoint.appendChild(left);

        var right = document.createElement('div');
        right.setAttribute('class', 'brc-slider-draggee-right');
        decPoint.appendChild(right);
        return decPoint;
    }
})();
