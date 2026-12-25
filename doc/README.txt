

********************************************
Often used variables.
********************************************


cssp = 'bsl' //used in CSS names to secure their separation from other vendors

ns = window.b$l
     Top application object. No application objects are outside of it.
     In other words, top application namespace.
     should be used rarely to avoid name conflicts,
     do use or create sub-namespaces returned/imported by window.b$l.apptree

$$ - This is a home made jquery. Once there was a client who forbade using jquery. Because of it is hard to use dom objects directly, this object wraps basic calls to dom.
     It is constructed in file src/vendor/bsl/core/dom.js.

These handy functions are explained in src/vendor/bsl/core/namespace.js:
sn( string, object, default ) - gets object[ string ], creating it if it's missing;
        main purpose of this function is make extension of namespaces independent on
        module execution order in index.html, ajax calls, and function calls.
haz( object, string ) - gets own property of an object which may be missing
has( object, string ) - tells if that property is defined
nspaste( target, source ) - copies properties at every depth
eachprop( object, callback ) - calls callback for each property

These names are remnants of original overengineering:
fconf - "full config", namespace for full-application,
sconf - "subapplication config", namespace for lemma,
        sconf = fconf.sconf.

//they are storages of configuration: fconf, full config is intended for framework switches,
//sconf - for lemma; just to ease name conflicts;

sDomF, sDomN, - additional namespaces for lemma model; F stands for functions, N stands for data
ssF, ssD, - the same for them; possibly redundant constructs;
rg, - the same purpose as above, redundant namespaces of original overengeneering.
rgtools - possibly relates for batton "lab" for some model options, choice of functions in lemma 5,
          thickness of lines, capture model states;
rg - stands for registry, often used for geometrical object: dots, lines, ...

amode - keeps current model state: var { logic_phase, aspect, submodel, subessay } = amode;

logic_phase usually takes values as strings "proof", "clame", "corollary", so has semantics of fragment of logical text,

aspect usually takes values as "english", "latin", "exercise", 'comment" - is a languge or cosmetic  form of own logic_phase,

Precisely strings "proof", "claim", ... "latin", "english" are assigned to logic_phase_id and aspect_id
correcspondingly in code. These string are keys in Book-text segments in form:
*::*claim|english
...


essays - compiled essays of lemma, built in src/base/parser/load-essays.js:
essays[ logic_phase_id ][ aspect_id ] = {
    subessays        - array of { id, header, script, ... }
    subessaysById    - the same subessays by id
    defaultSubessay
}



********************************************
Gui layouts
********************************************
Screen:
    site-navigation menu  - on page top,
    main workspace:
        text workspace        simulation workspace
           lemma-menu           simulation super-scene
           essay                    simulation-scene
            subessay0
               esslay                       svg-scene
               ...                          legend-scene

        for desktop: text workspace - on left, simulation workspace - on right,
        for mobile:  text workspace - on top, simulation workspace - below,

lemma-main-menu
    horizontal: theory-menu: claim/proof/...
    vertical: aspect-menu: Latin, English, Addendum, ...


aspect-menu submenu: subessays - vertical

********************************************
menu-dom-structure
    fapp.fappRoot$.addClass( 'logic_phase--' + amode.logic_phase + ' aspect--' + amode.aspect );
        sDomN.essaionsRoot$ = $$.create('div').addClass( bsl-text-widget leftside-menuholder )
            leftSide_menuRotator$ = $$.create('div').addClass( 'left-side-menu-rotator' ) ||| made in build_menu_top_leafs_placeholders()
                sDomN.teafs$[ mcat_id ] = $$.create('div').addClass( 'menu-teaf ' + mcat_id ) ||| build_menu_top_leafs_placeholders()
                    var teaf$ = sDomN.teafs$[ mcat_id ];
                    //------------------------------------
                    // shuttle
                    //------------------------------------
                    decorationsContainer$ = $$.create('div').addClass( 'tleaf-decorations-container' )   ||| build_teaf__localfun( mcat_id, subcatsMenu,
                         decorOfShuttle$ = $$.create('div').addClass( 'shuttle shape' )
                         /// subcatsMenu.list.forEach( function( mitem, mitemIx ) {
                         //leafRk.itemShadow$ = $$.create('div').addClass( 'shadow shape' ) ||| make_menu_leaf__onceLocFun()
                    li$ = leafRk.li$ = $$.create('div').addClass( 'shape litem' )   ||| make_menu_leaf__onceLocFun()
                            .on('click', function( event ) {}
                            .append([
                                $$
                                    .create('div').addClass( 'caption' )
                                    .append( 
                                        [   videoPlaceholder$,
                                            leafRk.mItemCaptionHtml$ = $$.create('span').html( caption )
                                        ]
                                    )
                            ]);    
CSS classes tree:
    bsl-text-widget leftside-menuholder                         
        left-side-menu-rotator
            'menu-teaf ' + mcat_id
                tleaf-decorations-container
                    'shadow shape'
                'litem'
                    'caption'
********************************************




********************************************
Notes
********************************************
Lemma can have few study-models (submodels),
    each subessay belongs only to one submodel,
    default submodel is "common"

topic-engine-css
    <script src="src/base/parser/topic-css.js"></script>


********************************************
//\\specific variables
********************************************
In lemma2 "predT" stands for predefined-topic colors.
In other lemmas it is named as "topicColors_elected"

These are the colors assigned for specific groups of logically bound itmes:

In some lemmas, they can be, for example:
green for given shapes,
red for forces
blue for times,

Format is: values purposed for RGBA color:
values

[R, G, B, Adefault, A-mouse-highlighted]

For example: "inscribed-rectangles"      : [100,  0, 100, 0.4, 0.7].

********************************************
\\//specific variables
********************************************
