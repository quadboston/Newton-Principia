/*
    table logical structure:
        logical rows built up on clusters,
        clusters are logical cells,
        clusters have set of visual cells,
        visual cells which go to visual-row
*/
(function(){
const { sn, $$, nsmethods, gloCss, mat, has, haz, haff, fldo, sconf,
        fconf, ssF, ssD,
        sDomF, stripp, amode, stdMod, toreg, rg, mlegend, CONST,
    } = window.b$l.atree();
mlegend.conf2table = conf2table;
const {LEGEND_TABLE, LEGEND_ROW, LEGEND_CLUSTER} = CONST;
sn( 'mainlegend', rg );
return;


//=========================================
// //\\ creates studystep table
//      does one time work of html creation
//=========================================
function conf2table(farg){let{
    //optional, to enable different legend methods
    //for different amode.studystep,
    //and for auto amode.studystep visibility
    //if it is not preset in cssClass,
    studystep,

    rowsCount,
    clustersCount,
    tableCaption,
    noTableTitle,
    cellsVisibilityCondition,
    //tableVisibilityCondition, //never used
    makesCaptionCluster,

    //two optional alternativees:
    spawnsClusterConf, //alternative 1
    legendConf,

    updatesDataForCell, //optional
    updatesCaptionCluster,
    updatesTableTitle,
    createsIdleFirstRow_forFormat,
    columnWidths,
    overrides_global_css, //optional
}=stripp(farg);
    if(
        has( legendConf, 'table' ) &&
        haz( legendConf.table, 'cssClass' )
    ){
        var tableCssClass = legendConf.table.cssClass;
    } else {
        if( studystep ){
            var tableCssClass = 'studystep--'+studystep;
        } else {
            var tableCssClass = '';
        }
    }
    //machine made id (,id) to not stamble upon user made id
    studystep = studystep || '_-id';
    //machine made prefix to not stamble upon user made id
    const ltable_rgn = 'ltable--' + studystep;
    mlegend.mlegend_conf2css();
    {
        const mark = /\b__no\-cluster\-inner\-border\b/;
        var noClusterInnerBorder = !!tableCssClass.match( mark );
        if( noClusterInnerBorder ){
            tableCssClass = tableCssClass.replace(mark, ' ' );
        }
    }
    if( overrides_global_css ){
        gloCss.add8update(
            overrides_global_css,
            'mlegend-css'
        );
    }
    if( legendConf ){
        rowsCount       = legendConf.rows.length;
        clustersCount   = legendConf.rows[0].clusters.length;
    }
    var stdstepLeg = rg.mainlegend[studystep] =
        {updates_mainLegend};
    var clustersToUpdate = [];
    var tableCaption$;
    var domModel$ = {
        columnCaptionsRow: [],
        body$: [],
    };
    //securing optional functions
    cellsVisibilityCondition = cellsVisibilityCondition ||
        (()=>true);
    var tb = stdstepLeg.tableDom = createsTablePlaceholder();
    createsIdleFirstRow_forFormat = createsIdleFirstRow_forFormat ||
        createsIdleFirstRow_forFormat_default;
    createsIdleFirstRow_forFormat(tb, columnWidths);
    !noTableTitle && createsTableTitle();
    creates_caption8body_rows();
    if( fconf.sappId === 'b3lemma5' ){
        updates_tableVisibility();
    }
    return;

    ///====================
    /// creates GUI table
    ///====================
    function createsTablePlaceholder(){
        const tb$ = $$
        .c('table')
        .to( stdMod.legendRoot$ )
        .cls( 'mlegend')
        .css( 'border-collapse', 'collapse' )
        ;
        tb = tb$();
        tableCssClass && tb$.addClass( tableCssClass );
        if(legendConf){
            const gsTable = {
                kind: LEGEND_TABLE,
                rgn: ltable_rgn,
                rgShape: sn( ltable_rgn, rg ),
                dont_create_tp_from_rgn: true,
                cssClass: tableCssClass,
            };
            ssF.makesCssClass(gsTable);
            //emulates media_upcreate:
            $$.$(tb).addClass( gsTable.rgShape.cssClass );
        }
        return tb;
    }

    ///====================
    /// creates table title
    ///====================
    function createsTableTitle(){
        if( !tableCaption ) return;
        var row = $$.c('tr').to( tb )();
        tableCaption$ = $$.c('td')
            .a('colspan','33')
            .addClass('table-caption')
            .css( 'border', 'none' )
            .html( tableCaption )
            .to(row);
    }

    ///=====================
    /// first row for format
    /// , non visible cells and borders
    ///=====================
    function createsIdleFirstRow_forFormat_default(tb,columnWidths){
        $$.$(tb).css( 'table-layout', 'fixed' );
        //idle first row to format table for fixed-layout
        const row$ = $$.c('tr')
            .addClass( 'tostroke')
            .css( 'visibility', 'collapse' )
            .to(tb);
        if( columnWidths ){
            columnWidths.forEach( wid => {
                $$.c('td').html( wid ).to(row$);
            });
        } else {
            //todm not surely width ratios will be as these
            $$.c('td').html( 'xxx' ).to(row$);
            $$.c('td').html( 'xxxxxxx' ).to(row$);
            $$.c('td').html( 'xx' ).to(row$);
        }
    }

    function creates_caption8body_rows(){
        //================================================
        // //\\ creates first row below the table caption;
        //================================================
        if( makesCaptionCluster ) {
            var row = $$.c('tr').to( tb )();
            var rowRack = domModel$.columnCaptionsRow;
            for( var clusterIx=0; clusterIx < clustersCount;
                clusterIx++
            ){
                var clusterPars = makesCaptionCluster({
                    row,
                    clusterIx,
                });
                rowRack[ clusterIx ] = buildsClusterDom(
                    Object.assign(
                    {
                        row,
                        clusterIx,
                    },
                    clusterPars
                ));
            }
            updates_captionRow();
        }
        //================================================
        // \\// creates first row below the table caption;
        //================================================

        //================================================
        // //\\ creates rows below captions-row
        //================================================
        for( var rowIx=0; rowIx < rowsCount; rowIx++ ){
            var row = $$.c('tr').to( tb )();
            var rowRack = domModel$.body$[ rowIx ] = [];
            if( legendConf ){
                var row_rgn = ltable_rgn +'_-'+rowIx;
                const gsRow = {
                    kind: LEGEND_ROW,
                    rgn: row_rgn,
                    rgShape: sn( row_rgn, rg ),
                    dont_create_tp_from_rgn: true,
                    cssClass: legendConf.rows[rowIx].cssClass,
                };
                ssF.makesCssClass(gsRow);
                //emulates media_upcreate:
                $$.$(row).addClass( gsRow.rgShape.cssClass );
            }
            ///================================================
            /// creates cells for given row
            ///================================================
            for( var clusterIx=0;
                clusterIx < clustersCount; clusterIx++
            ){
                if( !cellsVisibilityCondition( rowIx, clusterIx ) ){
                    continue;
                }
                if( spawnsClusterConf ){
                    var clusterPars = spawnsClusterConf({
                        rowIx,
                        clusterIx,
                        row,
                        legendConf,
                    });
                } else {
                    var clusterPars = mlegend.spawnsClusterConf_tpl({
                        rowIx,
                        clusterIx,
                        legendConf,
                    })
                }
                rowRack[ clusterIx ] = buildsClusterDom(
                    Object.assign({
                        rowIx,
                        clusterIx,
                        clustersCount,
                        row,
                        row_rgn,
                    },
                    clusterPars
                ));
            }
        }
        //================================================
        // \\// creates rows below captions-row
        //================================================
    }

    //=========================================
    ///Makes:  magnitude's cluster in table,
    ///Effect: represents magnitude in html-table-row in
    ///        form "clusterKey = mvalue",
    ///Input:  clusterKey = magnitude name
    function buildsClusterDom({
        rowIx,
        clusterIx,
        clustersCount,
        row,
        row_rgn,
        clusterKey,//tp-aware
        tpCssName, //unfilteredYetCapsTopic-with-additional-tokens
        clusterCaption,
        ixOfSpanBeginning,
        spanVal,
        alignCaptionToRight,
        noEqualSign,
        style,
    }){
        tpCssName = nsmethods.rgn2snake( tpCssName || clusterKey );
        var dataMonospace = tpCssName.indexOf( 'data-monospace' ) > -1;
        if( dataMonospace ) {
            tpCssName = tpCssName.replace( /(\s+data-monospace)/,'' );
        }
        tpCssName = 'tp-' + tpCssName;
        // //\\ adds gshapes for clusters and row
        const rgn = row_rgn + '-'+ clusterIx;
        const gsCluster = {
            kind: LEGEND_CLUSTER,
            rgn,
            rgShape: sn( rgn, rg ),
            cssClass: tpCssName,
            dont_create_tp_from_rgn: true,
        };
        ssF.makesCssClass(gsCluster);
        // \\// adds gshapes for clusters and row

        var cells$ = [];
        //========================================================
        // //\\ cell = value title
        //========================================================
        if( clusterCaption ){
            clusterCaption = clusterCaption || clusterKey;
        } else {
            ////this avoids missing html cell
            clusterCaption = ' ';
        }
        var c$ = $$.c('td')
            .html( clusterCaption )
            .addClass('tostroke tocolor tobold '
                + gsCluster.rgShape.cssClass
            )
            .css( 'padding-left', '5px' )
            .css( 'padding-right', '5px' )
            .to(row);
        if( alignCaptionToRight ){
            c$.addClass('align-to-right');
        }
        noClusterInnerBorder &&
            c$.css( 'border-right', 'none' );
        if( ixOfSpanBeginning === 0 )
            { c$.a( 'colspan', '' + spanVal ); }
        cells$.push( c$ );
        //========================================================
        // \\// cell = value title
        //========================================================

        //========================================================
        // //\\ cell = equality tocken
        //========================================================
        if( !noEqualSign ) {
            //$$.c('td').html( noEqualSign ? '' : '=' ).to(row)
            var c$ = $$.c('td')
                .html( '=' )
                .to(row)
                //.addClass('eq-sign')
                ;
            cells$.push( c$ );
        }
        //========================================================
        // \\// cell = equality tocken
        //========================================================

        //=======================================================
        // //\\ cell = value placeholder
        //      , cell of data,
        //=======================================================
        var valuePlaceholder$ = $$.c( 'td' )
            //.cls( 'value' )
            .cls( 'tostroke tocolor tobold ' +
                gsCluster.rgShape.cssClass +
                (dataMonospace ? ' monospace' : '') )
            .css( 'padding-right', '5px' )
            .css( 'padding-left', '5px' )
            .to( row );
        noClusterInnerBorder &&
            valuePlaceholder$.css( 'border-left', 'none' );
        if( ixOfSpanBeginning === 2 ) {
            valuePlaceholder$.a( 'colspan', '' + spanVal );
        }
        cells$.push( valuePlaceholder$ );
        clustersToUpdate[ clusterKey ] = valuePlaceholder$();
        //=======================================================
        // \\// cell = value placeholder
        //=======================================================

        ///"quick and angry" made clumsy style engine
        if( style ) {
            style.forEach( (stl,six) => {
                stl.forEach( st => {
                    cells$[ six ].css( st[0], st[1] );
                });
            });
        }
        return cells$;
    }

    //=========================================
    // this function goes to rg....[ltable_rgn],
    // in specific lemmas, same nameed function
    // can be in stdMod,
    //
    // //\\ updates values during simulation
    //      can be called from slider and from
    //      other places
    //=========================================
    function updates_mainLegend (){
        //todom
        // called 3x when should only be called once
        // console.log('updates_mainLegend actual');
        if( !fldo.solvable_orbit ) {
            //todm unclear scenario, not all lemmas
            //employ solvable_orbit
            //stdMod.legendRoot$.css( 'display', 'none' );
            return;
        } else {
            stdMod.legendRoot$.css( 'display', 'block' );
        }
        !noTableTitle && updatesTableTitle &&
            updatesTableTitle({ tableCaption$ });
        updates_captionRow();
        for( var rowIx = 0; rowIx < rowsCount; rowIx++ ){
            for( var clusterIx=0; clusterIx < clustersCount; clusterIx++ ){
                if( !cellsVisibilityCondition( rowIx, clusterIx ) ) continue;
                if( updatesDataForCell ){
                    var ucluster = updatesDataForCell({
                        rowIx, clusterIx, });
                } else {
                    var ucluster = mlegend.updatesCluster_tpl({
                        rowIx, clusterIx, legendConf });
                }
                var { clusterCellIx, htmlbody, } = ucluster;
                domModel$.body$[ rowIx ][ clusterIx ][
                    clusterCellIx ].html( htmlbody );
            }
        }
        if( fconf.sappId === 'b3lemma5' ){
            updates_tableVisibility();
        }
    }
    //=========================================
    // \\// updates values during simulation
    //=========================================

    ///================================================
    /// refills first row below the table caption;
    ///================================================
    function updates_captionRow(){
        if( updatesCaptionCluster ) {
            var len = clustersCount;
            for( var clusterIx=0; clusterIx < len; clusterIx++ )
            {
                var { columnCaptionTitle, clusterCellIx  } =
                    updatesCaptionCluster({ clusterIx, });
                domModel$.columnCaptionsRow[ clusterIx ][ clusterCellIx ]
                    .html( columnCaptionTitle )
                    ;
            }
        }
    }

    ///================================================
    /// selectively makes table's cells visible
    /// only by cellsVisibilityCondition
    ///================================================
    //does effect only for lemma5-divided...
    //because of cellsVisibilityCondition
    function updates_tableVisibility(){
        //updatesTableDisplay(); //never used
        //--------------------------------------------
        // //\\ hides all cells
        //--------------------------------------------
        if( makesCaptionCluster ) {
            for( var clusterIx=0; clusterIx<clustersCount; clusterIx++ )
            {
                domModel$.columnCaptionsRow[ clusterIx ].forEach( c$ => {
                    c$.addClass( 'hidden' );
                });
            }
        }
        for( var rowIx=0; rowIx < rowsCount; rowIx++ )
        {
            for( var clusterIx=0; clusterIx <= clustersCount-rowIx-1;
                 clusterIx++ )
            {
                domModel$.body$[ rowIx ][ clusterIx ]
                    .forEach( c$ => {
                    c$.addClass( 'hidden' );
                });
            }
        }
        //--------------------------------------------
        // \\// hides all cells
        //--------------------------------------------

        //--------------------------------------------
        // //\\ shows cells by condition
        //--------------------------------------------
        if( makesCaptionCluster ) {
            for( var clusterIx=0; clusterIx < clustersCount; clusterIx++ )
            {
                domModel$.columnCaptionsRow[ clusterIx ]
                    .forEach( c$ => {
                    ///by design, captions visibility is the same as row-0
                    //exist only in lemma5-divided-differences
                    cellsVisibilityCondition( 0, clusterIx ) &&
                        c$.removeClass( 'hidden' );
                });
            }
        }
        for( var rowIx = 0; rowIx < rowsCount; rowIx++ )
        {
            for( var clusterIx=0; clusterIx < clustersCount; clusterIx++ )
            {
                cellsVisibilityCondition( rowIx, clusterIx ) &&
                domModel$.body$[ rowIx ][ clusterIx ].forEach( c$ => {
                    c$.removeClass( 'hidden' );
                });
            }
        }
        //--------------------------------------------
        // \\// shows cells by condition
        //--------------------------------------------
    }
}
})();