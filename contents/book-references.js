//The books that the texts refer to. An element with the attribute
//book-reference-id="<name of a book below>" shows that book's title, followed by
//the element's own text, such as "page 486". A click on them opens the details.
(function () {
    const { ssD } = window.b$l.apptree({});

    ssD.bookReferences = {
        'latin-on-e-rara': buildReference(
            '<i>Philosophiae Naturalis Principia Mathematica</i>',
            `Auctore Isaaco Newtono<br><br>
            Newton, Isaac<br>
            Londini [i.e. London], 1726<br>
            3rd Edition<br>
            ETH-Bibliothek Zürich<br>
            Shelf Mark: Rar 4176<br>
            License: public domain<br>
            Persistent Link: <a href="https://doi.org/10.3931/e-rara-1235">https://doi.org/10.3931/e-rara-1235</a>`,
        ),

        Densmore: buildReference(
            '<i>Newton’s Principia: The Central Argument</i>',
            `Dana Densmore, with translation and diagrams by William H. Donahue.<br>
            <a href="https://www.greenlion.com/books/NewtonPrincipia.html">
            <i>Newton’s Principia: The Central Argument</i></a>
            (3rd ed., 2003; reprinted 2010 with minor revisions).<br>
            Green Lion Press.`,
        ),

        'Bernard-Cohen-Anne-Whitman': buildReference(
            'The <i>Principia</i>, Cohen and Whitman translation',
            `Cohen, I. B., Whitman, A., &amp; Budenz, J. (1999).<br>
            <a href="https://www.jstor.org/stable/10.1525/j.ctt9qh28z">
            <i>The Principia: Mathematical Principles of Natural Philosophy</i></a> (1st ed.).<br>
            University of California Press.`,
        ),

        'Bernard-Cohen-guide': buildReference(
            '<i>A Guide to Newton’s Principia</i>',
            `Cohen, I. B. (1999). <i>A Guide to Newton’s Principia</i>. In
            <a href="https://www.jstor.org/stable/10.1525/j.ctt9qh28z">
            <i>The Principia: Mathematical Principles of Natural Philosophy</i></a> (1st ed.).<br>
            University of California Press.`,
        ),
    };
    return;


    //src/base/dom/openers.js makes a click open the details
    function buildReference(title, details) {
        return `
            <div class="isclosed">
                <div class="trigger-option"><span class="reference-title">${title}</span></div>
                <div class="trigger-content">${details}</div>
            </div>`;
    }
})();
