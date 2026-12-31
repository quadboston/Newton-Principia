(function () {
    var {
        $$,
        fapp, fconf, sapp, html,
    } = window.b$l.apptree({
    });
    sapp.buildListOfLemmas = buildListOfLemmas;
    html.builds_homePane = builds_homePane;
    return;


    function builds_homePane() {
        var subsiteImg = fconf.pathToContentSiteImg;

        buildHeader();
        buildHowTo();
        buildTableOfContents();
        buildOptions();
        buildAbout();
        buildTranslations();
        buildFeedbackAndTip();
        padBottom();


        //==================================================
        // //\\ header
        //==================================================
        function buildHeader() {
            $$.create('header').addClass("default").to(fapp.homePage$()).html(`
            <div class="hp-section-wrap">
                <div class="landing-text">
                    <h1 class="landing-title">${fconf.appDecor.homePageCaption}</h1>
                    <br><br>
                    <p class="landing-subtitle">${fconf.appDecor.homePageSubCaption}</p>
                    <p class="sub-title">${fconf.appDecor.homePageSubtitle}</p>
                </div>
            </div>
            <img class="newton-img" alt="portrait of Newton"
                 src="${subsiteImg}/${fconf.appDecor.landingImage}">
            `);
        }
        //==================================================
        // \\// header
        //==================================================


        //==================================================
        // //\\ table of contents
        //==================================================
        function buildTableOfContents() {
            var coreText = '<h2 id="model-list">Table of contents</h2>' + buildListOfLemmas(true);
            $$.create('div').addClass('landing-table-of-contents hp-section-wrap').to(fapp.homePage$())
                .html(coreText);
        }
        //==================================================
        // \\// table of contents
        //==================================================


        //==================================================
        // //\\ how-to
        //==================================================
        function buildHowTo() {
            const videoExample = fapp.pageQuery('b1sec1lemma2', 'claim', 'video');
            const coreText = `
            <div class="hp-section-wrap">
                <h2>How it works</h2>
                <div class="how-to__rows">
                    ${buildHowToRow({
                        caption: 'See what Newton means',
                        text: 'Hover over or tap colored words to highlight what they refer to in the diagram.',
                        link: fapp.pageQuery('b1sec2prop2', 'proof'),
                        image: 'colored-words',
                        alt: 'words in the proof of Proposition 2 highlight parts of its diagram',
                    })}
                    ${buildHowToRow({
                        caption: 'Explore the figure',
                        text: 'Drag the hollow points to change the diagram, along with any data or graph.',
                        link: fapp.pageQuery('b1sec2prop7', 'proof'),
                        image: 'hollow-points',
                        alt: 'dragging points of Proposition 7 changes its diagram and graph',
                    })}
                    ${buildHowToRow({
                        caption: 'Watch a limit being approached',
                        text: 'Here, adding more rectangles brings the areas together.',
                        link: fapp.pageQuery('b1sec1lemma2'),
                        image: 'limit',
                        alt: 'more rectangles bring the areas of Lemma 2 closer to each other',
                    })}
                </div>
                <p>
                    Use the tabs across the top to read the proof or solution, along with any corollaries.
                    On some pages, the Video tab at the left edge explains the text in plain language
                    (<a href="${window.location.pathname}${videoExample}">see an example</a>).
                </p>
            </div>`;
            $$.create('div').addClass('how-to').to(fapp.homePage$())
                .html(coreText);
        }

        function buildHowToRow({ caption, text, link, image, alt }) {
            return `
                <div class="how-to__row">
                    <div>
                        <h3>${caption}</h3>
                        <p>${text}</p>
                        <p><a href="${window.location.pathname}${link}">Try it</a></p>
                    </div>
                    <picture>
                        <source srcset="${subsiteImg}/${image}-still.webp"
                                media="(prefers-reduced-motion: reduce)">
                        <img src="${subsiteImg}/${image}.webp" alt="${alt}"
                             width="1056" height="594" loading="lazy">
                    </picture>
                </div>`;
        }
        //==================================================
        // \\// how-to
        //==================================================


        //==================================================
        // //\\ options
        //==================================================
        function buildOptions(coreText) {
            var coreText = `
                <h2>Options</h2>
                <div>
                    <p class="option__text">
                        <label><input type="checkbox" id="fadeCheckbox">
                            Overlay original diagrams (beta)</label><br>
                        <label><input type="checkbox" id="latinCheckbox">
                            Show Latin tabs (experimental)</label><br>
                    </p>
                </div>`;
            $$.create('div').addClass('options hp-section-wrap').to(fapp.homePage$())
                .html(coreText);
        }
        //==================================================
        // \\// options
        //==================================================


        //==================================================
        // //\\ about wrapper
        //==================================================
        function buildAbout() {
            var coreText = `
                <div class="about__author">
                    <h2>About</h2>
                    <p class="hp-text-section-body">
                        <span class="dd-label"><a href="https://www.linkedin.com/in/john-scott-61956614/">John Scott</a>:</span>
                            concept, production, programming, video<br>
                        <span class="dd-label"><a href="https://bastyon.com/konstantin_kirillov">Konstantin Kirillov</a>:</span>
                            lead programming, UI<br>
						<span class="dd-label"><a href=" https://sarahrosannabusch.ca">Sarah Rosanna Busch</a>:</span>
                            programming, UI<br>
						<span class="dd-label"><a href="https://www.funneractic.com/About.html">David McMurtrie</a>:</span>
                            programming<br>
                        <span class="dd-label"><a href="https://www.linkedin.com/in/kathryn-lepome">Kathryn LePome</a>:</span>
                            voice<br>
                        <span class="dd-label"><a href="https://github.com/quadboston/Newton-Principia">Source Code</a>:</span> 
                            open source, MIT license. Built ${fapp.buildDateString}, <span style="color: ${fapp.versionColor}">Version ${fapp.version}</span><br>
                        <span class="dd-label"><a href="changelog/changelog.html">What’s New</a></span> 
                    </p>
                </div>`;
            $$.create('div').addClass('hp-text-section hp-section-wrap').to(fapp.homePage$())
                .html(coreText);
        }
        //==================================================
        // \\// about wrapper
        //==================================================


        //==================================================
        // //\\ translattion wrapper
        //==================================================
        function buildTranslations() {
            var coreText = `
                <div>
                    <h2>Translations</h2>
                    <p class="hp-text-section-body">
                        This website contains copyrighted material used under the ‘fair use’ provisions of copyright law (17 U.S.C. § 107) for the purpose of scholarship.
                    </p><p class="hp-small-text-section-body">
                        The English text of Newton’s lemmas and propositions is from the translation by I. Bernard Cohen and Anne Whitman, assisted by Julia Budenz: <span class="dd-label"><a href="https://www.jstor.org/stable/10.1525/j.ctt9qh28z"><em>The Principia: Mathematical Principles of Natural Philosophy</em></a></span>. It is complete, and its modern English makes Newton’s reasoning easier to follow.
                        <br><br>
                        In a few places, a note uses Newton’s Latin to correct a misprint, or gives the wording of William H. Donahue’s translation, from Dana Densmore’s <span class="dd-label"><a href="https://www.greenlion.com/books/NewtonPrincipia.html"><em>Newton’s Principia: The Central Argument</em></a></span>.
                    </p>
                </div>`;
            $$.create('div').addClass('hp-text-section hp-section-wrap').to(fapp.homePage$())
                .html(coreText);
        }
        //==================================================
        // \\// legal wrapper
        //==================================================

        //==================================================
        // //\\ feedback wrapper
        //==================================================
        function buildFeedbackAndTip() {
            var coreText =
                `
                <div class="feedback">
                    <span class="feedback-label"><a href="javascript:decryptEmail('Y29udGFjdEBzY2llbmNlaGlrZS5jb20=');">Feedback</a></span> is welcome, as are donations:
                
                    &nbsp;<a href='https://ko-fi.com/L4L618688P' target='_blank'><img height='24' style='border:0px;height:24px;' 
                    src='https://storage.ko-fi.com/cdn/kofi1.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>
                </div>
                `;
            $$.create('div').addClass('hp-text-section hp-section-wrap').to(fapp.homePage$())
                .html(coreText);
        }
        //==================================================
        // \\// feedback wrapper
        //==================================================


        //==================================================
        // //\\ pad bottom
        //      (Without padding at the bottom of the homepage, desktop Safari 18.1.1 cuts off text.
        //      Chrome and Edge are fine, so for them this just adds innocuous space.)
        //==================================================
        function padBottom() {
            // todm fix this by css not by markup
            var coreText = `<div class="hp-text-section"></div>`;
            $$.create('div').to(fapp.homePage$())
                .html(coreText);
        }
        //==================================================
        // \\// pad bottom
        //==================================================
    }


    // param: true if building for homepage, false if building for Contents button
    function buildListOfLemmas(isHomepage) {
        var landingPath = window.location.pathname;
        var book = null;
        var coreText = '';
        fconf.ix2lemmaDef.forEach(function (sappItem) {
            if (sappItem.sappId === 'home-pane') return;
            if (book === null || book !== sappItem.book) {
                if (book !== null) {
                    coreText += '</ul></div>';
                }
                book = sappItem.book;
                let cls = '';
                let cls2 = book === "Book 1" ? ' class="column"' : '';

                ////add title "Book ... " when list switches to the next book ...
                coreText += `
                    <div class="content-book-title">
                            <span class="book-title">${book}</span>
                    </div>
                `;
                coreText += '<div' + cls2 + '><div' + cls  + `><ul>`;
            }
            let chosen = sappItem.sappId === fconf.sappId ? ' chosen' : '';
            //links open the page's English claim, whichever tabs are open now
            coreText += `
                <li><a href="${landingPath}${fapp.pageQuery(sappItem.sappId)}"
                    class="lemma-item-title ${chosen}">&nbsp;&nbsp;&nbsp;${sappItem.caption}
                    </a>
                </li>`;
            if (isHomepage && sappItem.sappId === "b1sec2prop7") {
                coreText += `</ul></div></div><div class="column"><div><ul>`;
            }
        });
        coreText += '\n</ul></div></div>';
        return coreText;
    }
})();
