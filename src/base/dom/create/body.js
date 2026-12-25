(function () {
    var {
        ns, $$, haz, userOptions,
        fapp, sapp, sDomN, html, fconf,
    } = window.b$l.apptree({
    });
    html.builds_body_4_home8lemma = builds_body_4_home8lemma;
    sDomN.landingPage8Options_click = landingPage8Options_click;
    return;


    function builds_body_4_home8lemma() {
        //===================================
        // //\\ creates application root
        //===================================
        var fappRoot$ =
            fapp.fappRoot$ = $$
              .create('div')
              .addClass('bsl-approot appid-' + fconf.sappIdUnCamel)
              .to(document.body);
        //===================================
        // \\// creates application root
        //===================================


        //===================================
        // //\\ makes CSS testers
        //      we do this as soon as possible to enable the test service ...
        //===================================
        ns.create_mobile_tester(fappRoot$(),
                                 fconf.MOBILE_MEDIA_QUERY_WIDTH_THRESHOLD);
        //===================================
        // \\// makes CSS testers
        //===================================


        //==========================================
        // //\\ creates home page behind the scenes
        //==========================================
        fapp.homePage$ = $$
              .create('div')
              .addClass('bsl-home-pane is-hidden')
              .to(fappRoot$);
        //==========================================
        // \\// creates home page behind the scenes
        //==========================================


        //==========================================
        // //\\ creates basic css
        //==========================================
        //creates these two style tags before the others, since a later style
        //tag's rules win over an earlier one's
        ns.globalCss.add('', 'home');
        ns.globalCss.add('');
        //==========================================
        // \\// creates basic css
        //==========================================


        //todm: must be appMode

        //==================================================
        // //\\ page master menu
        //==================================================
        var ww = fconf.sappId2lemmaDef[fconf.sappId];
        let caption = ww.caption;

        //pageNavTopBar
        var navBar$ =
            sDomN.pageNavTopBar$ =
            $$.create('div').addClass('page-top-nav-bar')
            .to(fapp.fappRoot$)
            ;
        //==================================================
        // //\\ builds home button
        //==================================================
        //==================================================
        // \\// builds home button
        //==================================================

        //==================================================
        // //\\ builds drop down button
        //==================================================
        navBar$
            .append(sDomN.homeButton$ = $$
                .create('div')
                .addClass("master-pagination-btn home-button")
            )
            .append(sDomN.returnToLemmaButton$ = $$
                .create('div')
                .addClass("master-pagination-btn return-to-lemma-button")
                .on('click', function () {
                    return landingPage8Options_click();
                 })
            );
        //==================================================
        // \\// builds drop down button
        //==================================================

        navBar$
            .append(sDomN.middleNavBar$ = $$.create('div').addClass('middle-subnav-bar')
                //==================================================
                // //\\ site menu: builds lemmas' navigator
                //==================================================
                .append(
                    sDomN.leftButton$ = $$
                    .create('div')
                    .addClass("master-pagination-btn left")
                    .attr('title', 'Previous item of site content.')
                )
                .append(
                    sDomN.midddleButton$ = $$
                    .create('div')
                    .addClass("master-pagination-btn current-lemma")
                    .attr('title', 'Current content')
                    //todo hard problem: why border is still black?
                    .css('border', '3px solid rgba(150, 175, 200, 1)')
                    .html(caption)
                )
                .append(
                    sDomN.rightButton$ = $$
                    .create('div')
                    .addClass("master-pagination-btn right")
                    .attr('title', 'Next item of site content.')
                )
                //==================================================
                // \\// site menu: builds lemmas' navigator
                //==================================================
            );
        //==================================================
        // \\// page master menu
        //==================================================

        sDomN.homeButton$.html(fillsLemmasList());
        sDomN.returnToLemmaButton$.html(fconf.appDecor.backButtonCaption);

        //==================================================
        // //\\ application version label
        //==================================================
        $$.create('div')
            .to(fapp.fappRoot$) //document.body )
            .addClass('test-version')
            .css('position', 'absolute')
            .css('bottom', '10px')
            .css('right', '10px')
            .css('color', fapp.versionColor)
            .css('font-size', '10px')
            .html('Version ' + fapp.version);
        //==================================================
        // \\// application version label
        //==================================================
    }
    ///inserts itself into sDomN.homeButton$.html
    function fillsLemmasList() {
        var coreText =
        `
            <div class="lemma-list-opener isclosed" style="position:absolute; text-align:left;">
                <div class="trigger-option" style="text-align:left;">
                    Contents
                </div>
                <div class="trigger-content content-list">
                   <div class='scrollable-content'> <!-- only scrolls when page is short -->
        `;//rid content-book-title, content-book-title left-home- button
        coreText += `<br>
                <div>
					<div class="lemma-item-title go-to-front-page"
						style="margin-bottom:0; margin-top:0; margin-left:1em; display:inline-block; padding: 0.4em 5em; box-sizing:border-box; text-align:center;"
						onclick="window.b$l.sapp.dnative.landingPage8Options_click();"
						title="Go to home page"
					>🏠</div>
                </div><br>
        `;
        coreText += sapp.buildListOfLemmas(false) +
        `
                   </div>
                </div>
            </div>
        `;
        fapp.fappRoot$.on('click', function (event) {
            stepUp(event.target)
        });
        return coreText;
    }
    ///recurses up till button found or nothing found,
    ///if button found, does nothing,
    ///if not, then closes list,
    function stepUp(el) {
        if (!el || !el.className || typeof el.className !== 'string') {
            ////c cc( 'reached the top of dom tree' );
            let b = document.body.querySelector(
                '.master-pagination-btn.home-button div');
            $$.wrap(b).removeClass('isopen').addClass('isclosed');
            return;
        }
        if (el.className.indexOf('trigger-option') < 0) {
            stepUp(el.parentNode);
        }
    }

    function landingPage8Options_click(goToFrontPage) {
        userOptions.userOptions_2_updatedGUI();

        if (typeof goToFrontPage === 'undefined') {
            goToFrontPage = fapp.homePage$().className.indexOf('is-hidden') > -1;
        }
        ////it does always click on landing of pure home page when
        ////no lemmas called
        if (goToFrontPage) {
            //keeps the styles of the home page and of the lemma apart: the
            //home page's are only enabled while it's shown
            ns.globalCss.enable('home');

            fapp.homePage$.removeClass('is-hidden');
            sDomN.returnToLemmaButton$.removeClass('non-displayed');

            fapp.fappRoot$.css('overflow', 'visible');
            document.body.style.overflow = 'visible';
            $$.wrap(document.body).addClass('contents');
            sDomN.homeButton$.addClass('non-visible');
        } else {
            ns.globalCss.disable('home');

            fapp.homePage$.addClass('is-hidden');
            sDomN.returnToLemmaButton$.addClass('non-displayed');
            sDomN.homeButton$.removeClass('non-visible');

            document.body.style.overflow = 'hidden';
            $$.wrap(document.body).removeClass('contents');
            //todm patch
            let sce$ = haz(sDomN, 'simSScene$');
            if (sce$) {
                sce$.css('display', 'inline-block');
            }
        }
    }
})();
