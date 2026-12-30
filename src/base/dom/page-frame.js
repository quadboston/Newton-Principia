//Creates the top bar, with the list of contents, and switches between the
//page and the front page.
(function () {
    const {
        ns, $$, nsmethods,
        fapp, sapp, fconf,
        sDomN, html,
        userOptions,
    } = window.b$l.apptree({
    });
    html.createPageFrame = createPageFrame;
    sDomN.toggleFrontPage = toggleFrontPage;
    return;


    //Creates the elements that every page has. The front page is part of each
    //page, hidden until the reader goes to it.
    function createPageFrame() {
        fapp.fappRoot$ = $$.create('div')
            .addClass('bsl-approot appid-' + nsmethods.toCssIdentifier(fconf.sappId))
            .to(document.body);
        fapp.homePage$ = $$.create('div')
            .addClass('bsl-home-pane is-hidden')
            .to(fapp.fappRoot$);

        //creates these two style tags before the others, since a later style
        //tag's rules win over an earlier one's
        ns.globalCss.add('', 'home');
        ns.globalCss.add('');

        createTopBar();
        createVersionLabel();
    }


    function createTopBar() {
        sDomN.homeButton$ = createButton('home-button')
            .html(contentsList());
        sDomN.returnToLemmaButton$ = createButton('return-to-lemma-button')
            .html(fconf.appDecor.backButtonCaption)
            .on('click', () => toggleFrontPage());
        sDomN.leftButton$ = createButton('left')
            .attr('title', 'Previous item of site content.');
        sDomN.currentPageButton$ = createButton('current-lemma')
            .attr('title', 'Current content')
            .css('border', '3px solid rgba(150, 175, 200, 1)')
            .html(fconf.sappId2lemmaDef[fconf.sappId].caption);
        sDomN.rightButton$ = createButton('right')
            .attr('title', 'Next item of site content.');

        $$.create('div')
            .addClass('page-top-nav-bar')
            .to(fapp.fappRoot$)
            .append([
                sDomN.homeButton$,
                sDomN.returnToLemmaButton$,
                $$.create('div')
                    .addClass('middle-subnav-bar')
                    .append([
                        sDomN.leftButton$,
                        sDomN.currentPageButton$,
                        sDomN.rightButton$,
                    ]),
            ]);
        fapp.fappRoot$.on('click', closeContentsList);
    }

    function createButton(cssClass) {
        return $$.create('div').addClass('master-pagination-btn ' + cssClass);
    }

    function createVersionLabel() {
        $$.create('div')
            .to(fapp.fappRoot$)
            .addClass('test-version')
            .css('position', 'absolute')
            .css('bottom', '10px')
            .css('right', '10px')
            .css('color', fapp.versionColor)
            .css('font-size', '10px')
            .html('Version ' + fapp.version);
    }


    function contentsList() {
        let coreText =
        `
            <div class="lemma-list-opener isclosed" style="position:absolute; text-align:left;">
                <div class="trigger-option" style="text-align:left;">
                    Contents
                </div>
                <div class="trigger-content content-list">
                   <div class='scrollable-content'> <!-- only scrolls when page is short -->
        `;
        coreText += `<br>
                <div>
					<div class="lemma-item-title go-to-front-page"
						style="margin-bottom:0; margin-top:0; margin-left:1em; display:inline-block; padding: 0.4em 5em; box-sizing:border-box; text-align:center;"
						onclick="window.b$l.sapp.dnative.toggleFrontPage();"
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
        return coreText;
    }

    //A click on the list's own button opens or closes it (see trigger.js); a
    //click anywhere else closes it.
    function closeContentsList(event) {
        if (event.target.closest('.trigger-option')) return;
        $$.wrap(document.querySelector('.master-pagination-btn.home-button div'))
            .removeClass('isopen')
            .addClass('isclosed');
    }


    //Shows the front page if goToFrontPage is true and the page itself if it is
    //false. Without it, switches from one to the other.
    function toggleFrontPage(goToFrontPage) {
        userOptions.userOptions_2_updatedGUI();

        if (typeof goToFrontPage === 'undefined') {
            goToFrontPage = fapp.homePage$().className.indexOf('is-hidden') > -1;
        }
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
        }
    }
})();
