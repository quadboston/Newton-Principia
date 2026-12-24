(function () {
    const {
        sn, nsmethods, nspaste, haz, has, eachprop,
        ssD, topics, topicColors_repo, topicStyles,
        topicLinksByConfig, topicLinks, sconf,
    } = window.b$l.apptree({
        ssFExportList: {
            collectsTopicLinks,
            convertsTopicLinksToHtml,
        },
    });
    const delayedLinks = sn('delayedLinks', ssD);


    //---------------------------------------------
    // //\\ topic engine variables
    //---------------------------------------------
    let linkCount = 0;

    const SEPARATOR_REG = /\s+|\//;

    //todo: these regexes do proliferate in two files
    //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions

    //for delaeyd batch tp-clause:
    //1. these chars "[ \ ^ $ . | ? * + ( )"  must not exist in caption
    //   ¦controls¦caption¦¦¦
    //2. caption must not be naked in controls for ordinary tp-clause and in
    //   , until this fixed, controls for batch.

    const TOPIC_LINK_PATTERN =
        '(¦[^¦]+|)¦' +  //catches config
        '([^¦]+)'   +   //catches topic caption
        '¦¦'        +   //catches topic terminator
        '(?:(¦)(¦)*' +  //catches delayed topc-link for MathJax sibling
        '|(\n|.)|$)';   //catches remainder for later accurate replacement

    //flag: u 	"unicode"; treat a pattern as a sequence of unicode code points.
    const ALL_TOPIC_LINKS_REG = new RegExp(TOPIC_LINK_PATTERN, 'gu');
    //flag "g": With this flag the search looks for all matches,
    //          without it – only the first match is returned.
    //          https://javascript.info/regexp-introduction
    //.adding flag "g" ruins the job ... why?
    //.perhaps: "The g flag with match will only return multiple whole
    //          matches, not multiple sub-matches"
    //          https://stackoverflow.com/questions/19913667
    //          /javascript-regex-global-match-groups
    const TOPIC_LINK_REG = new RegExp(TOPIC_LINK_PATTERN, 'u');
    //---------------------------------------------
    // \\// topic engine variables
    //---------------------------------------------
    return;


    ///*************************************************************
    ///Used: in landing parser and in user-console-messages.
    ///Inputs: text string, text
    ///
    ///Does nothing to change acriveFrag, its text, or its HTML.
    ///     acriveFrag contains the "core-semantical-text-content"
    ///Collects
    ///      |...|..|| - like preanchor-topics by TOPIC_LINK_PATTERN;
    ///Results in:
    ///     link.topicIds                 [ topicId ] = true;
    ///     topicStyles[ topicId ]
    ///*************************************************************
    function collectsTopicLinks(
        ///text are obtained from Book
        ///with help by ACTION_SPLITTER = /¿/
        text
    ) {
        const linkTexts = text.match(ALL_TOPIC_LINKS_REG);

        if (linkTexts) {
            linkTexts.forEach(linkText => {
                ////loops via all anchors having topic-link tl-TOPIC
                //by RegExp( TOPIC_LINK_PATTERN, 'u' );
                const parsedLink = linkText.match(TOPIC_LINK_REG);
                //=========================================
                // //\\ indexes topic links and colors
                //=========================================
                //parsedLink[3] === '(?:(¦)(¦)*' +  //catches delayed topc-link for MathJax sibling
                if (parsedLink[3]) {
                    ///this array collects information for spawning plain-words (which are
                    ///original match keys), collected info will be used later for first-step for
                    ///replacing plain-words with match-clauses,
                    ///in the later second-step replacement, match-clauses will be normally
                    ///parsed to html-anchors as usual "tp-topics",
                    delayedLinks[parsedLink[2]] = {

                        //total future match clause = string aka  ¦anchor config¦anchor caption¦¦
                        //note: trailing ¦¦ are stripped,
                        match: parsedLink[0].substring(0,
                                //"length-1" erases last char which is "¦"
                                //if is ¦IN¦¦¦, then makes ¦IN¦¦,
                                parsedLink[0].length-1
                        ),
                        caption: parsedLink[2],  //anchor caption = first match key
                    };
                    //todo: now do remove this tp-clause from text
                }

                //=========================================
                //config is a set of words;
                //This is pre-anchor index and not the "unique key".
                //But it is an index of topicLinksByConfig.
                //(Recall beginning of '¦([^¦]+)¦' ... which catches config.)

                //todm: make config a leftSideTpCombination_id
                //      make topics.topicLinksByConfig a lstpc_id__2__linkRack

                let config = parsedLink[1];
                ///we must do key preporcessing, for time 1 out of 2:
                ///handle strip '' or generate key
                if (config === '') {
                    ////no config found, taking caption as config
                    config = parsedLink[2]
                } else {
                    ////config found, extracting it
                    config = config.substring(1, config.length);
                }
                //at the moment config is a set of commands,
                //"config" is a poor word,
                //=========================================

                //=========================================
                // collects first link and "loses" others,
                // collects into topicLinksByConfig
                //
                ///this scenario makes link missed from index index, but
                ///it does not matter because these links are searched and
                ///replaced again in aFrags_2_aFragsWithAnchor
                ///recall: topicLinksByConfig lives in lemma-scope.
                //=========================================
                //right name would be anid2arack //anchor id 2 anchors rack
                //of properties
                if (!topicLinksByConfig.hasOwnProperty(config)) {
                    ////does strip duplicate propery config
                    ////from topicLinksByConfig
                    ////  id is equal to config

                    //counts unique ids
                    const index = linkCount++;

                    //recall: links and topicLinksByConfig do live in lemma-scope.
                    topicLinks[index] =
                    ///at the moment, stripped duplicate links have nothing like
                    ///this object
                    topicLinksByConfig[config] = {
                        index: index,
                        topicIds: {},
                    };
                }
                const link = topicLinksByConfig[config];
                //=========================================
                // \\// indexes topic links and colors
                //=========================================

                //=========================================
                // //\\ indexes topics locally and globally
                //=========================================
                // splits anchor-configuration to smaller tokens, each
                // token for separate topic or for reserved-command,
                // words - are "commands",
                //-------------------------------------------------------
                // //\\ extracts an optional *href*URL command
                //      must happen BEFORE split( SEPARATOR_REG ), because
                //      SEPARATOR_REG also splits on "/" and would shred
                //      any URL. Notation example:
                //          ¦P *href*https://example.com/page¦caption¦¦
                //      "P" still drives the mouseover-highlight of
                //      object P exactly as before; the extra token
                //      just additionally makes "caption" a real link.
                //-------------------------------------------------------
                const HREF_REG = /\*href\*(\S+)/;
                const hrefMatch = config.match(HREF_REG);
                if (hrefMatch) {
                    link.href = hrefMatch[1];
                    //strips the *href*URL token out so it is not also
                    //mistaken for a topic-id by the split below
                    config = config.replace(HREF_REG, '').trim();
                }
                //-------------------------------------------------------
                // \\// extracts an optional *href*URL command
                //-------------------------------------------------------
                link.words = config.split(SEPARATOR_REG).filter(Boolean);
                const ANCHOR_COLOR_REG = /\*anch-color\*(.+)/;
                /// loops via separate anchor operators
                /// collected in anchor's rack
                link.words.forEach(
                    anchorOperator => {
                    //..........................................................
                    // //\\ checks for reserved topic categories
                    //      like '*anch-color*given', ...
                    //..........................................................
                    if (anchorOperator.match(ANCHOR_COLOR_REG)) {
                        const ww = anchorOperator.match(ANCHOR_COLOR_REG);
                        //.fixed set to tp-link
                        link['fixedColor'] = haz(topicColors_repo, ww[1]);
                        return;
                    }
                    //..........................................................
                    // \\// checks for reserved topic categories
                    //..........................................................

                    //lowcase anchor's topic id
                    const topicId = nsmethods.toCssIdentifier(anchorOperator);
                    //link has collection of anchor commands,
                    ///now we do add link.tpid2tru to link,
                    if (topicId  && topicId.replace(/ /g, '')) {
                        link.topicIds[topicId] = true;
                        //if topicId keyName is missed, then an empty object created
                        if (!has(topicStyles, topicId)) {
                            const href = window.location.href;
                            if (!href.includes('glossary') && !href.includes('conics')) {
                                ccc('Helper: text topic "'+topicId +'" ' +
                                    'is missed in js-code. '
                                );
                            }
                            //for this keyName, 'fixed-colors'
                            //is a flag and is = 'undefined',
                            //don't forget topicStyles is in topics.topicStyles
                            sn(topicId,
                                topicStyles // maps, topicId -> topicId
                            );
                        }
                    }
                });
                //=========================================
                // \\// indexes topics locally and globally
                //=========================================
            });
        }
    }


    //Frag. step II. Norm. and anchor-texts.
    //======================================================================
    // 1) wraps active and static fragment texts into object and
    // 2) replaces scriptedAnchors with real anchors text
    //    <a ... tl-NNNNN extraClasses ...
    //======================================================================
    ///Input:   fragment - string or dictionary of strings,
    ///         string = subessay.fragments[ ...ix-of-fragment... ],
    ///         each string is a plain text, pre-ready for final-HTML-text,
    ///Output:  ready for html act8stat_fragments_texts rack,
    ///         see format at (*) in code below ...
    function convertsTopicLinksToHtml(
        fragment,
    ) {
        let textByState;
        if (typeof (fragment) === 'object') {
            ////we have active fragments:
            ////     { name1 : fragBody_raw1,
            ////       name2 : fragBody_raw2,
            ////       ....
            textByState = nspaste({}, fragment);
        } else {
            ////normalizes fragment string to comply with active fragments format:
            ////     { static : text,
            ////     }
            ////       ....
            textByState = { 'static': fragment };
        }
        const htmlByState = {};
        eachprop(textByState, (
            text,   //this is a plain text,
                            //pre-ready for final-HTML-text,
                            //it will be modified few times here without
                            //affecting originally supplied fragment argument.
            state
        ) => {
            //these subs are the KINGs of processing the Book
            //  doesInsertSiteHTMLMacros( text )
            //  insertsDelayedLinks( text )
            //text = UTF-string of minimal Book-text-fragment

            //***************************************************
            // //\\ Macros filter
            //      (Macros are not "tp-anchor-scripts", macros
            //      are "undivided text bricks".)
            //      Raw html-script-text is text.
            //      Main place to add more text
            //      preconversions before
            //      convertion text to tp-anchor-scripts.
            //***************************************************

            //----------------------------------------------------
            // //\\ processes tp-batch-controllers
            //      by replacing marks with tp-script-clauses:
            //          if there are marks in book-text, then replaces all of them,
            //      implemented, since proposition 14,
            //----------------------------------------------------
            if (has(sconf, 'insertDelayedBatch')) {
                text = insertsDelayedLinks(text);
            }
            //----------------------------------------------------
            // \\// processes tp-batch-controllers
            //----------------------------------------------------

            //***************************************************
            // \\// Macros filter
            //***************************************************

            htmlByState[state] = {
                //(*) format:
                //text ready to be injected into html dom$
                fragBody: text.replace(ALL_TOPIC_LINKS_REG, buildsAnchor),
                              //normalizes scriptedAnchors to form <a ... tl-NNNNN extraClasses ...
            };
        });
        return htmlByState;

        //--------------------------------------------------------
        // //\\ html conversion of body fragments
        //--------------------------------------------------------
        // todo: to fix the bug, topics and links ids must be collected here.
        //       perhaps make a special parser for |...|| incursions.

        function buildsAnchor(
            match,          //total match:      ¦anchor config¦anchor caption¦¦
            config,    //¦anchor config
            caption,       //anchor caption
            delayedFlag,          //close flag ¦
            farFlag,        //far flag   ¦
            remainder       //everything remained between ¦conf¦caption¦¦¦¦ and
                            //next occrance of ¦conf¦caption¦¦¦¦
        ) {
            ///we must do config preporcessing again, for time 2 out of 2:
            ///do handle strip==='' or generate config
            if (config === '') {
                config = caption;
            } else {
                //strips "¦" from the lead of config:
                config = config.substring(1, config.length);
            }

            const link = topics.topicLinksByConfig[config];
            let extraClasses = delayedFlag ? ' delayed-anchor' : '';
            extraClasses += farFlag ? ' delayed-far' : '';


            //***********************************************************
            // This anchor with non-empty extraClasses will be hidden? and
            // will be a "seed" from
            // which its config will be spread on to siblings with
            // the same content. Siblings will become anchors which
            // are linked to media content configured in the seed,
            //***********************************************************
            //.we cannot use config because spaces inside of it, so
            //.we use tplink_ix_str
            //.todm ... this is a real bug: index does not count all links with
            //          the same config, same config.
            //          So, different targets will be "killed", and
            //          there will be only one target.

            //-------------------------------------------------------
            // //\\ optional real hyperlink, set via *href*URL command
            //      in the anchor-config, e.g. ¦P *href*URL¦caption¦¦
            //      the tl-NNN mouseover-highlight class/behavior keeps
            //      working exactly as before; this just additionally
            //      turns the caption into a clickable link.
            //-------------------------------------------------------
            let hrefAttr = '';
            if (link.href) {
                //minimal escaping so a stray '"' in the URL can't
                //break out of the attribute
                const safeHref = link.href.replace(/"/g, '&quot;');
                //inline cursor:pointer guarantees the pointer-hand
                //shows up even if site css sets cursor:default on
                //.tl-N anchors (likely, since they weren't real links
                //before). "has-href" class is an extra hook in case
                //css wants to style real links differently (e.g. an
                //underline or icon) beyond just the cursor.
                extraClasses += ' has-href';
                hrefAttr = ' href="' + safeHref + '" style="cursor:pointer"';
            }
            //-------------------------------------------------------
            // \\// optional real hyperlink
            //-------------------------------------------------------

            const repl = '<a class="tl-' + link.index + extraClasses + '"' + hrefAttr + '>'+ caption +
                       '</a>' + (remainder || '');
            return repl;
        }
        //--------------------------------------------------------
        // \\// html conversion of body fragments
        //--------------------------------------------------------
    }


    ///replaces raw words with value from value found in
    ///collection of delayedLinks
    ///runs before tp machine parses text
    function insertsDelayedLinks(text) {
        if (Object.keys(delayedLinks).length) {
            let regEx = '';
            eachprop(delayedLinks, (lnk) => {
                //these chars "\ [ ] { } ( ) \ ^ $ . | ? * +" must not exist in caption:
                //see https://javascript.info/regexp-escaping
                //caption is a "raw word caption": made before as:
                //      caption : parsedLink[2],  //anchor caption = original-raw-caption
                //      must have no destroy-reg-ex-chars = [ ] { } ( ) \ ^ $ . | ? * +
                regEx += (regEx ? '|' : '') + lnk.caption;
            });
            //***************************************************************
            //matchinig keyword in text must be separated by spacer,brackets,
            //some punctuation chars,
            //***************************************************************
            //in reg.ex., don't do (...)+ for dividors, apparently
            //JS-replce machinery does not remember more than one dividor:
            const dividors = '(\\s|\\n|\\r|\\[|\\]|\\(|\\)|' +
                           '\\{|\\}|\\+|\\.|\\*|-|;|,)';
            regEx = new RegExp(dividors + '(' + regEx + ')' + dividors, 'ug');
            text = text.replace(regEx, function (arg) {
                ///returns full-replacer = full match which
                ///        is match=leadingDividor+|config|caption||+trailingDividor,
                ///        this full-replacer is inserted after execution of this "return",
                return arguments[1] + //leading spacer

                       //this "match" will be a match-key for future replacement with anchor
                       //match===all===config+key+pipes: aka: ¦v2graph VSarea¦ABFD¦¦
                       delayedLinks[arguments[2]].match +

                       arguments[3];  //trailing spacer: !!it cannot be used in ajacent RegEx if any,
                                      //must: KWA dividorA dividorB KWB, not dividorA is the same as
                                      //dividorB
            });
        }
        return text;
    }
})();
