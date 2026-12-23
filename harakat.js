/**
 * Harakat qatlami: tuzilma qayta çizilganda elementlar sakrab emas, siljib yangi joyiga boradi.
 * Yangi element yuqoridan tuşadi, öçirilgani uçib ketadi. Faqat transform va opacity işlatiladi.
 */
(function () {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const viz = document.getElementById('visualization');
    // funksiya: [element selektori, yangi element qayerdan, öçirilgani qayerga]
    const PARTS = {
        renderLinkedList: ['.ll-node-wrapper', [0, -70], [0, 70]],
        renderLinkedQueue: ['.ll-node-wrapper', [70, 0], [-70, 0]],
        renderStack: ['.stack-item', [0, -120], [0, -120]],
        renderQueue: ['.queue-item', [90, 0], [-90, 0]],
        renderTree: ['.tree-node-dom', [0, -60], [0, 60]],
        renderHashing: ['.hash-item', [0, -50], [0, 40]],
        renderHanoiDiscs: ['.hanoi-disk', [0, -80], [0, 0]],
        renderCircularQueue: ['.cq-slot.filled .cq-slot-val', [0, -46], [0, 46]]
    };
    const EASE = 'cubic-bezier(.22, .9, .3, 1.12)';
    let fresh = true;                       // mavzu yangi oçildi: eski joylar hisobga olinmaydi

    function places(sel) {
        const seen = {}, out = new Map();
        viz.querySelectorAll(sel).forEach(el => {
            const t = (el.querySelector('.ll-data') || el).textContent.trim();
            seen[t] = (seen[t] || 0) + 1;
            out.set(t + '#' + seen[t], { el, r: el.getBoundingClientRect() });
        });
        return out;
    }

    Object.entries(PARTS).forEach(([name, [sel, from, to]]) => {
        const base = window[name];
        if (!base) return;
        window[name] = function (...args) {
            if (calm.matches) return base(...args);
            const wasFresh = fresh, old = wasFresh ? new Map() : places(sel);
            fresh = false;
            base(...args);
            const now = places(sel);
            let n = 0;
            now.forEach((p, key) => {
                const el = p.el, was = old.get(key), k = p.r.width / (el.offsetWidth || p.r.width) || 1;
                const own = getComputedStyle(el).transform, rest = own === 'none' ? '' : own;
                if (was) {
                    const dx = (was.r.left - p.r.left) / k, dy = (was.r.top - p.r.top) / k;
                    if (Math.abs(dx) + Math.abs(dy) < 1) return;
                    const lift = name === 'renderHanoiDiscs' ? [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: `translate(${dx}px, -170px)`, offset: .3 }, { transform: 'translate(0, -170px)', offset: .68 }, { transform: 'none' }]
                        : [{ transform: `translate(${dx}px, ${dy}px) ${rest}` }, { transform: rest || 'none' }];
                    el.animate(lift, { duration: name === 'renderHanoiDiscs' ? 620 : 420, easing: name === 'renderHanoiDiscs' ? 'ease-in-out' : EASE });
                } else {
                    el.animate([{ transform: `translate(${from[0]}px, ${from[1]}px) ${rest}`, opacity: 0 }, { transform: rest || 'none', opacity: 1 }],
                        { duration: 440, delay: wasFresh ? Math.min(n++ * 45, 400) : 60, easing: EASE, fill: 'backwards' });
                }
            });
            const box = viz.getBoundingClientRect();
            old.forEach((p, key) => {
                if (now.has(key) || !(to[0] || to[1]) || old.size - now.size > 2) return;
                const g = p.el.cloneNode(true);
                g.removeAttribute('id');
                g.classList.add('ghost');
                g.style.cssText = `position:absolute;margin:0;width:${p.r.width}px;height:${p.r.height}px;left:${p.r.left - box.left + viz.scrollLeft}px;top:${p.r.top - box.top + viz.scrollTop}px;transform:none`;
                viz.appendChild(g);
                g.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${to[0]}px, ${to[1]}px) rotate(${to[0] ? -6 : 5}deg)`, opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
                setTimeout(() => g.remove(), 390);
            });
        };
    });

    const init = window.initVisualizer;
    window.initVisualizer = function () { fresh = true; init(); };
})();

// Saralaş hisoblagiçi: neçta soliştiriş va almaştiriş bajarildi
(function () {
    const viz = document.getElementById('visualization');
    let cmp = 0, swp = 0, box = null;
    new MutationObserver(list => {
        for (const m of list) {
            if (m.type === 'childList') { if (m.target === viz && [...m.addedNodes].some(n => n.className === 'bar')) { cmp = swp = 0; box = null; } continue; }
            const el = m.target;
            if (!el.classList.contains('bar')) continue;
            const was = m.oldValue || '';
            if (el.classList.contains('comparing') && !was.includes('comparing')) cmp++;
            if (el.classList.contains('swapping') && !was.includes('swapping')) swp++;
        }
        if (!cmp && !swp) return;
        if (!box || !box.isConnected) { box = document.createElement('div'); box.className = 'sort-count'; viz.appendChild(box); }
        const t = `Soliştiriş: ${Math.ceil(cmp / 2)}  Almaştiriş: ${Math.ceil(swp / 2)}`;
        if (box.textContent !== t) box.textContent = t;
    }).observe(viz, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
})();

// Nazariya matnidagi `kod` bölaklari kod körinişida çiqsin
(function () {
    const base = window.renderTheoryPanel, body = document.getElementById('theoryPanelBody');
    window.renderTheoryPanel = function () {
        base();
        const walk = document.createTreeWalker(body, NodeFilter.SHOW_TEXT), hits = [];
        while (walk.nextNode()) if (/`[^`]+`/.test(walk.currentNode.data)) hits.push(walk.currentNode);
        hits.forEach(t => {
            const box = document.createDocumentFragment();
            t.data.split('`').forEach((part, i) => { if (i % 2) { const c = document.createElement('code'); c.textContent = part; box.append(c); } else box.append(part); });
            t.replaceWith(box);
        });
    };
})();
