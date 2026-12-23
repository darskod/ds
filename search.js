/**
 * Qidiruv: hamma mavzular (nomi, tavsifi, nazariyasi, kodi) va ma'ruza fayllari içidan.
 * Yangi va eski imlo farq qilmaydi: «röyxat», «royxat», «ro'yxat» bir xil topiladi.
 */
(function () {
    const input = document.getElementById('dsSearch');
    const panel = document.getElementById('dsSearchResults');
    if (!input || !panel) return;

    const MAX_TOPICS = 8, MAX_FILES = 5;
    let index = null, active = -1;

    const fold = s => String(s || '').toLowerCase()
        .replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/ö/g, 'o').replace(/ğ/g, 'g')
        .replace(/['‘’ʻʼ`´]/g, '').replace(/\s+/g, ' ').trim();
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    const texts = o => typeof o === 'string' ? o : o && typeof o === 'object' ? Object.values(o).map(texts).join(' ') : '';

    // Mavzular boşqa fayllarda ham qöşiladi, şuning uçun röyxat birinçi qidiruvda tuziladi
    function build() {
        const topics = DSA_TOPICS.flatMap(cat => cat.subtopics.map(sub => ({
            cat: cat.id, sub: sub.id, title: sub.title.uz, group: cat.title.uz,
            fields: [
                [fold(sub.title.uz), 10],
                [fold(texts((DSA_THEORY[sub.id] || {}).title) + ' ' + sub.id + ' ' + cat.id.replace(/_/g, ' ') + ' ' + cat.title.uz), 6],
                [fold(texts(sub.desc)), 3],
                [fold(texts(DSA_THEORY[sub.id])), 2],
                [fold(texts(sub.code)), 1]
            ]
        })));
        const files = new Map();
        const add = (href, name, kind) => { if (href && !files.has(href)) files.set(href, { href, name, kind, hay: fold(name) }); };
        Object.values(LECTURE_MATERIALS).forEach(m => {
            add(m.pptx, m.pptxLabel || m.pptxName, 'Taqdimot');
            (m.extraPptx || []).forEach(p => add(p.file, p.name, 'Taqdimot'));
            (m.codes || []).forEach(c => add(c.file, c.name, 'C++ fayl'));
        });
        return { topics, files: [...files.values()] };
    }

    // Har bir söz topilişi şart; ball — söz uçragan eng muhim joy böyiça
    function score(topic, words) {
        let total = 0;
        for (const w of words) {
            const hit = topic.fields.find(f => f[0].includes(w));
            if (!hit) return 0;
            total += hit[1];
        }
        return total;
    }

    const options = () => [...panel.querySelectorAll('[role="option"]')];

    function setActive(i) {
        const list = options();
        active = list.length ? (i + list.length) % list.length : -1;
        list.forEach((el, n) => el.setAttribute('aria-selected', String(n === active)));
        if (active >= 0) {
            input.setAttribute('aria-activedescendant', list[active].id);
            list[active].scrollIntoView({ block: 'nearest' });
        } else input.removeAttribute('aria-activedescendant');
    }

    function close() {
        panel.hidden = true;
        input.setAttribute('aria-expanded', 'false');
        input.removeAttribute('aria-activedescendant');
        active = -1;
    }

    function render() {
        const words = fold(input.value).split(' ').filter(Boolean);
        if (words.join('').length < 2) return close();
        index = index || build();

        const topics = index.topics.map(t => ({ t, s: score(t, words) })).filter(x => x.s)
            .sort((a, b) => b.s - a.s).slice(0, MAX_TOPICS).map(x => x.t);
        const files = index.files.filter(f => words.every(w => f.hay.includes(w))).slice(0, MAX_FILES);

        let n = 0;
        const row = (attrs, name, note) =>
            `<a role="option" id="dsOpt${n++}" tabindex="-1" aria-selected="false" class="ds-result" ${attrs}><b>${esc(name)}</b><small>${esc(note)}</small></a>`;
        panel.innerHTML = topics.length || files.length
            ? topics.map(t => row(`href="#" data-cat="${t.cat}" data-sub="${t.sub}"`, t.title, t.group)).join('')
              + files.map(f => row(`href="${esc(f.href)}" download`, f.name, f.kind + ', yuklab oliş')).join('')
            : '<p class="ds-empty">Heç narsa topilmadi. Boşqa söz bilan urinib köring.</p>';
        panel.hidden = false;
        input.setAttribute('aria-expanded', 'true');
        setActive(0);
    }

    panel.addEventListener('click', e => {
        const a = e.target.closest('.ds-result');
        if (!a) return;
        if (a.dataset.sub) {
            e.preventDefault();
            selectCategory(a.dataset.cat);
            selectSubTopic(a.dataset.sub);
            // Tanlangan tablar tor ekranda ham körinib tursin
            document.querySelectorAll('.nav-tab-1.active, .nav-tab-2.active').forEach(t => {
                t.parentElement.scrollLeft = t.offsetLeft - t.parentElement.offsetLeft - 16;
            });
            window.scrollTo({ top: 0 });
        }
        input.value = '';
        input.blur();
        close();
    });

    input.addEventListener('input', render);
    input.addEventListener('focus', render);
    input.addEventListener('keydown', e => {
        if (e.key === 'Escape') { input.value = ''; close(); input.blur(); return; }
        if (panel.hidden) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
        else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); options()[active].click(); }
    });
    document.addEventListener('pointerdown', e => { if (!e.target.closest('.ds-search')) close(); });
    document.addEventListener('keydown', e => {
        if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
})();
