(function () {
    const {
        fconf, sconf,
        sDomF,
        stdMod, rg,
    } = window.b$l.apptree({
    });
    sDomF.loadBookPicture = loadBookPicture;
    sDomF.showBookPicture = showBookPicture;
    sDomF.hideBookPicture = hideBookPicture;
    return;


    //Loads the book's picture. The app start waits for it, so an empty
    //picture is loaded where there is none. The empty one stays hidden, as
    //Safari 26 drops the diagram's shadow where a fading picture overlaps it.
    function loadBookPicture(onLoaded) {
        const { bookPicture } = stdMod;
        bookPicture.dom$().onload = onLoaded;
        bookPicture.dom$
            .addClass('bsl-bg-image')
            .attr('draggable', 'false')
            .css('display', bookPicture.hasImage ? '' : 'none')
            .to(stdMod.simScene)
            .attr('src', bookPicture.src);
    }


    //Shows the book's picture and hides the model's letters. After the time
    //set in fconf, if any, the picture fades out and the letters appear.
    function showBookPicture() {
        rg.isModelRevealed = false;
        rg.allLettersAreHidden = true;
        stdMod.bookPicture.dom$.removeClass('in-study');
        if (typeof fconf.timeToShowOriginalDiagram_effective === 'number' &&
            fconf.timeToShowOriginalDiagram_effective > 0) {
            setTimeout(hideBookPicture, fconf.timeToShowOriginalDiagram_effective);
        }
    }


    //Fades the book's picture out and shows the model's letters.
    function hideBookPicture() {
        rg.isModelRevealed = true;
        rg.allLettersAreHidden = false;
        // with the study lab enabled, the book's picture stays visible
        // for comparing the model with it
        if (!sconf.enableStudylab) {
            stdMod.bookPicture.dom$.addClass('in-study');
        }
    }
})();
