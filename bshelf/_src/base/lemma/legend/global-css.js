(function(){
    const { gloCss, mlegend,
          } = window.b$l.atree();
    mlegend.mlegend_conf2css = mlegend_conf2css;
    return;


///========================================
///      todm:
///      the only reason for "flex"
///      it make table narrow ...
///      otherwise, margin may solves all
//========================================
function mlegend_conf2css(){
    const conf = `
.bsl-legend-root {
    box-sizing   : border-box;
    text-align   : center;
}

.mlegend {
    table-layout : auto;
    box-sizing   : border-box;
    margin-left  : 15px;
    margin-right : 15px;
}

/* we dont use .mlegend
   bc L2, L3 'tables' are given .main-lengend class,
   even though they aren't tables...
*/
.bsl-legend-root table {
    border: 2px solid grey; /*var(--border-color);*/
}

.mlegend td {
    text-align: center;
    border: 1px solid grey; /*var(--border-color);*/
}
.mlegend td.monospace {
    font-family : var(--data-numerical-font);
}
.mlegend.hidden {
    display:none;
}
.mlegend td {
    padding:1px;
    /* for dev mode: border: 1px solid black; */
}

/*====================================*/
/* //\\ table formatter               */
/*====================================*/
.mlegend td {
    text-align:left;
}
.mlegend td.table-caption {
    padding-bottom:4px;
    text-align:center !important;
    font-weight:bold;
}
.mlegend td.align-to-right {
    text-align:right;
}
.mlegend td.align-to-left {
    text-align:left;
}
.mlegend td:first-child,
.proof td:nth-child(4),
.corollary td:nth-child(4) {
/* bc labels aren't given their own class */
    min-width: 7em !important;
    text-align:right;
}
.mlegend td.value {
    font-family: var(--data-numerical-font);
    width: 5rem;
    padding-left: 1rem !important;
    height: 1rem;
    /* so vertical spacing stays constant when value is "at limit" */
}
.mlegend .eq-sign {
    text-align:center;
}
.mlegend .limit {
    font-family: var(--font-condensed);
}


/*------------*/
/* //\\ mix   */
/*------------*/
.mlegend {
    border-collapse: separate;
    border-spacing: 10px 0px;
}

.claim.row1,
.corollary.row1,
.proof.row1 {
    opacity:0;
}
/*------------*/
/* \\// mix   */
/*------------*/

.mlegend td {
    font-size:14px;
}

@media (max-width: 900px) {
    .mlegend td {
        font-size:11px;
    }
}

@media (max-width: 850px) {
    .mlegend td {
        font-size:10px;
    }
}

@media (max-width: 800px) {
    .mlegend td {
        font-size:13px;
    }
}

@media (max-width: 600px) {
    .mlegend {
        position:static;
        width:100%;
    }
}
`
    gloCss.add8update( conf, 'mlegend-css' );

}})();