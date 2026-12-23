/**
 * Har bir mavzuning öz havolasi: https://darskod.github.io/ds/#/dijkstra
 * Orqaga/oldinga tugmalari işlaydi, brauzer tabida mavzu nomi körinadi.
 */
(function () {
    const SITE = document.title;
    const find = id => {
        const cat = DSA_TOPICS.find(c => c.subtopics.some(s => s.id === id));
        return cat && { cat, sub: cat.subtopics.find(s => s.id === id) };
    };
    const fromHash = () => find(location.hash.replace(/^#\/?/, ''));
    let started = false, queued = false;

    function sync(replace) {
        const now = find(currentSubId);
        if (!now) return;
        document.title = `${now.sub.title.uz} · ${now.cat.title.uz} — Data Structures`;
        const hash = '#/' + currentSubId;
        if (location.hash !== hash) history[replace ? 'replaceState' : 'pushState'](null, '', hash);
    }

    // Kategoriya tanlanganda avval uning birinçi mavzusi oçiladi, şuning uçun manzil bir marta, oxirida yoziladi
    const base = window.selectSubTopic;
    window.selectSubTopic = function (id) {
        base(id);
        if (!started || queued) return;
        queued = true;
        queueMicrotask(() => { queued = false; sync(false); });
    };

    function open() {
        const t = fromHash();
        if (t && t.sub.id !== currentSubId) {
            selectCategory(t.cat.id);
            selectSubTopic(t.sub.id);
            window.scrollTo(0, 0);
        }
        return t;
    }

    // init() dan keyin işlaydi: script.js öz tinglovçisini oldinroq qöşgan
    window.addEventListener('DOMContentLoaded', () => {
        if (open()) sync(true);
        started = true;
    });
    window.addEventListener('popstate', () => {
        if (location.hash) { open(); sync(true); return; }
        // Manzilsiz boş holat: birinçi mavzu
        started = false;
        selectCategory(DSA_TOPICS[0].id);
        started = true;
        document.title = SITE;
    });
})();
