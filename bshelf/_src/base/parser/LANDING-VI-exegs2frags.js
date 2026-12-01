(function(){
const { ns, sn, eachprop, gloCss, exegs, topics, fconf, references,
        ssD} = window.b$l.atree({ ssFList: {
        exegs_2_frags,
      }
});


//*************************************************
//todm: buggy
//      1.Spanish forbidden, 2.non-reliable parsing
var ACTION_SPLITTER = /¿/g;

var ACTION_INDICATOR = '?';
//still buggy: var ACTION_INDICATOR = /¡/;
//*************************************************

//possible alternative:
//var ACTION_SPLITTER = /[\u00BF-\u00BF]/g;
return;

///===================================================================
///Splits bodyscript-of-exegesis into array of "active"-fragments.
///Attaches this array to exegesis.
///Fragments which is active is parsed into object.
///After this, the lowest node in exegs construct is
///subexeg = {
///     activeFrags //"physical content"
///     bodyscript { subessay : "text string, non-structured
///         physical content" }
///
///     essayHeader
///     classStr
///     ...
///}
///===================================================================
function exegs_2_frags (){

    //these keys are good, but not longer used,
    //will collect unique keys for aspect, logical_phase,
    //and subessay keynames:
    //let allTkeys = {};
    //let allAkeys = {};
    //let allSkeys = {};

    //==============================================
    // //\\ sapwns script-embedded-in-text to html
    //==============================================
    eachprop( exegs, ( studystepAspects, studystep_id ) => {
        //allTkeys[ studystep_id ] = true;
        eachprop( studystepAspects, ( exAspect, aspect_id ) => {
            //allAkeys[ aspect_id ] = true;
            exAspect.subexegs.forEach( ( subexeg, exegId ) => {
                //dirt: subexeg.domComponents  = [];
                const subessay = subexeg.essayHeader.subessay;
                subexeg.classStr = 'original-text ' +
                    studystep_id + ' ' + aspect_id +
                    ' subessay-' + subessay;
                //c cc( exegId, subexeg.classStr );
                //we do assume that exegId are already
                //converted to subessay "human names" where possible:
                //allSkeys[ subessay ] = true;

                //-----------------------------------------------------
                // //\\ preliminary prepasing to extract active content
                //-----------------------------------------------------
                var bodySplit = subexeg.bodyscript.split( ACTION_SPLITTER );

                //Creates array of subexeg.activeFrags.
                //Elements of this array are atomic fragments
                //which are either text or
                //JSON object which sets digram2text-action.
                //The action defines what fragment displays:
                //the action looks for application state and by this state
                //displays fragment's content.
                var activeFrags = bodySplit.map( function( splittee ) {
                    if( splittee.indexOf( ACTION_INDICATOR ) === 0 ) {
                        return JSON.parse( splittee.substring(1) );
                    } else {
                        return splittee;
                    }
                });
                //-----------------------------------------------------
                // \\// preliminary prepasing to extract active content
                //-----------------------------------------------------

                if( references.text ) {
                    ////todm: why adding ref. text is not controlled
                    ////by fragment itself, but
                    ////happens for each frag?
                    ////references to essay-sources to be cited
                    ////or to be the base of essay
                    activeFrags.push( references.text );
                }
                //array of JS-objects or strings of active Fragment text units
                subexeg.activeFrags = activeFrags;
                    //obtained by ACTION_SPLITTER = /¿/
            });
        });
    });
    //==============================================
    // \\// sapwns script-embedded-in-text to html
    //==============================================

    //==============================================
    // //\\ hide mask core scenario
    //==============================================
    //it is made dynamic because states do depend on lemma's text
    //const flgLessonYes= sn( 'flgLessonYes', ssD );
    //const flgLessonNo= sn( 'flgLessonNo', ssD );

    const flgNo= sn( 'flgNo', ssD );
    const flgYes= sn( 'flgYes', ssD );
    const flgYes_tb= sn( 'flgYes_tb', ssD );
    const flgYes_tr= sn( 'flgYes_tr', ssD );
    const flgYes_td= sn( 'flgYes_td', ssD );
    let showCss = '';
    let showCss_tb = '';
    let showCss_tr = '';
    let showCss_td = '';
    let hideCss = '';
    eachprop( flgYes, (prop, kname) => {
        showCss += (showCss ? ',\n' : '\n') +
        `div.bsl-simscene.${kname} .${kname}`;
    });
    eachprop( flgYes_tb, (prop, kname) => {
        showCss_tb += (showCss_tb ? ',\n' : '\n') +
        `div.bsl-simscene.${kname} table.${kname}`;
    });
    eachprop( flgYes_tr, (prop, kname) => {
        showCss_tr += (showCss_tr ? ',\n' : '\n') +
        `div.bsl-simscene.${kname} tr.${kname}`;
    });
    eachprop( flgYes_td, (prop, kname) => {
        showCss_td += (showCss_td ? ',\n' : '\n') +
        `div.bsl-simscene.${kname} td.${kname}`;
    });
    eachprop( flgNo, (prop, kname) => {
        const positive = kname.replace('--off-','--');
        hideCss += (hideCss ? ',\n' : '\n') +
        `div.bsl-simscene.${positive} .${kname}`;
    });
    let resultCss = `
        .bsl-simscene .hideefw
        {
            display: none;
        }
    `;
    if( showCss ){
        resultCss += `
        ${showCss}
        {
            display: block;
        }
    `;
    }
    if( showCss_tb ){
        resultCss += `
        ${showCss_tb}
        {
            display: table;
        }
    `;
    }
    if( showCss_tr ){
        resultCss += `
        ${showCss_tr}
        {
            display: table-row;
        }
    `;
    }
    if( showCss_td ){
        resultCss += `
        ${showCss_td}
        {
            display: table-cell;
        }
    `;
    }
    if( hideCss ){
        resultCss += `
            ${hideCss}
            {
                display: none;
            }
        `;
    }
    gloCss.update( resultCss );
    //good debug c cc( resultCss );
    //==============================================
    // \\// hide mask core scenario
    //==============================================
}
})();
