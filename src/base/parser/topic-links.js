//Finds the topic links in the text, such as ¦P orbit¦the planet¦¦, and turns
//them into anchors. Hovering over an anchor highlights its topics.
(function () {
    const {
        ns, nsmethods, haz, has,
        topicStyles, topicColors_repo, topicLinksByConfig, topicLinks, sconf,
    } = window.b$l.apptree({
        ssFExportList: {
            collectsTopicLinks,
            convertsTopicLinksToHtml,
        },
    });

    //Matches ¦config¦caption¦¦, or ¦caption¦¦ where the caption is also the
    //config. One more ¦ makes a delayed link (see insertsDelayedLinks) and
    //two more a delayed "far" link.
    //Groups: ¦config, caption, delayed ¦, far ¦, next character.
    const TOPIC_LINKS = /(¦[^¦]+|)¦([^¦]+)¦¦(?:(¦)(¦)*|(\n|.)|$)/gu;

    //Links written as ¦config¦caption¦¦¦, as ¦config¦caption¦¦ by caption.
    const delayedLinks = {};
    return;


    //Registers the links in the text. Links with the same config are one link,
    //      { index, topicIds, color, href }
    //with the last two only if the config sets them. Topics found here that
    //sconf doesn't define get an empty style, which setsTopicStyles fills in.
    function collectsTopicLinks(text) {
        for (const [match, config, caption, isDelayed] of text.matchAll(TOPIC_LINKS)) {
            if (isDelayed) {
                delayedLinks[caption] = match.slice(0, -1);
            }
            const key = linkKey(config, caption);
            if (!has(topicLinksByConfig, key)) {
                const link = parsesLinkConfig(key);
                link.index = topicLinks.length;
                topicLinks.push(link);
                topicLinksByConfig[key] = link;
                link.topicIds.forEach(createsTopicIfMissing);
            }
        }
    }

    function linkKey(config, caption) {
        return config ? config.substring(1) : caption;
    }

    //A config is a list of topics, separated by spaces or slashes, and
    //optionally
    //     *anch-color*name    a color for the link, by its name in
    //                         topicColors_repo; for links whose first topic
    //                         has no color of its own
    //     *href*URL           a page to open when the link is clicked
    function parsesLinkConfig(config) {
        const link = {};
        const topics = config
            //goes first since URLs have slashes
            .replace(/\*href\*(\S+)/, (match, url) => {
                link.href = url;
                return '';
            })
            .replace(/\*anch-color\*([^\s/]+)/, (match, colorName) => {
                const color = haz(topicColors_repo, colorName);
                link.color = color && ns.arr2rgb_rgba(color).rgb;
                return '';
            });
        const topicIds = topics.split(/[\s/]+/).filter(Boolean).map(nsmethods.toCssIdentifier);
        link.topicIds = [...new Set(topicIds)];
        return link;
    }

    function createsTopicIfMissing(topicId) {
        if (has(topicStyles, topicId)) return;
        topicStyles[topicId] = {};
        const { href } = window.location;
        if (!href.includes('glossary') && !href.includes('conics')) {
            console.log(`Helper: text topic "${topicId}" is missed in js-code. `);
        }
    }


    function convertsTopicLinksToHtml(text) {
        if (has(sconf, 'insertDelayedBatch')) {
            text = insertsDelayedLinks(text);
        }
        return text.replace(TOPIC_LINKS, buildsAnchor);
    }

    //A delayed link applies to its caption wherever that appears as a word:
    //after ¦v2graph VSarea¦ABFD¦¦¦, each ABFD becomes ¦v2graph VSarea¦ABFD¦¦.
    //The captions go into a regular expression, so they can't contain
    //characters that have a special meaning there: [ ] { } ( ) \ ^ $ . | ? * +
    function insertsDelayedLinks(text) {
        const captions = Object.keys(delayedLinks);
        if (!captions.length) return text;
        const separator = '([\\s[\\](){}+.*\\-;,])';
        const words = new RegExp(`${separator}(${captions.join('|')})${separator}`, 'ug');
        return text.replace(words, (match, before, caption, after) =>
            before + delayedLinks[caption] + after);
    }

    //Anchors have the class "tl-N", where N is the link's index. Delayed
    //links only define the link for other words, so CSS hides them.
    function buildsAnchor(match, config, caption, isDelayed, isFar, nextCharacter = '') {
        const link = topicLinksByConfig[linkKey(config, caption)];
        let classes = 'tl-' + link.index;
        let attributes = '';
        if (isDelayed) classes += ' delayed-anchor';
        if (isFar) classes += ' delayed-far';
        if (link.href) {
            classes += ' has-href';
            attributes = ` href="${link.href.replace(/"/g, '&quot;')}" style="cursor:pointer"`;
        }
        return `<a class="${classes}"${attributes}>${caption}</a>${nextCharacter}`;
    }
})();
