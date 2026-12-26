//Describes the page to browsers and search engines, in the document's head.
(function () {
    const {
        ns, $$,
        fapp, fconf,
        html,
    } = window.b$l.apptree({
    });
    const SITE = 'https://sciencehike.com/Newton-Principia/';
    html.describePage = describePage;
    fapp.pageQuery = pageQuery;
    return;


    function describePage() {
        const { sappId } = fconf;
        const { title, description } = fconf.sappId2lemmaDef[sappId];
        document.title = title;
        document.querySelector('meta[name="description"]').content = description;

        //gives search engines one address for all the tabs of a page
        $$.create('link')
            .attr('rel', 'canonical')
            .attr('href', SITE + (sappId === 'home-pane' ? '' : pageQuery(sappId)))
            .to(document.head);
    }

    //the end of the address that opens a page in its first tab
    function pageQuery(sappId) {
        return `?conf=sappId=${sappId},logic_phaseId=claim,aspectId=${ns.DEFAULT_ASPECT_ID}`;
    }
})();
